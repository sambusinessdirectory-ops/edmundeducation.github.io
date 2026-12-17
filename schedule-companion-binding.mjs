import {
  BufferAttribute, Matrix4, Mesh, NumberKeyframeTrack, Object3D, Skeleton, SkinnedMesh
} from "./vendor/three/three.module.js";

function coveredFaces(geometry, hidden) {
  const index = geometry.index;
  const count = index.count - hidden.count * 3;
  let authored, reordered, enabled = false;
  return on => {
    if (enabled === on) return;
    if (!authored) {
      authored = index.array.slice();
      reordered = authored.slice();
      const covered = new Uint8Array(index.count / 3);
      for (const face of hidden.array) covered[face] = 1;
      let keep = 0, cover = count;
      for (let i = 0; i < index.count; i += 3) {
        const inside = covered[i / 3];
        reordered.set(authored.subarray(i, i + 3), inside ? cover : keep);
        if (inside) cover += 3; else keep += 3;
      }
    }
    index.array.set(on ? reordered : authored);
    index.needsUpdate = true;
    geometry.setDrawRange(0, on ? count : index.count);
    enabled = on;
  };
}

function attachSkin(object, skeleton) {
  let mesh = object;
  if (!object.isSkinnedMesh) {
    mesh = new SkinnedMesh(object.geometry, object.material);
    Mesh.prototype.copy.call(mesh, object, false);
    const parent = object.parent;
    if (object.children.length) mesh.add(...object.children.slice());
    parent.remove(object);
    parent.add(mesh);
  }
  mesh.bind(skeleton, object.matrixWorld.clone());
  mesh.frustumCulled = false;
  return mesh;
}

// Garment shape keys are vectors in the sewing pattern's local coordinate frame.
// Transfer those vectors with the same linear transform as their original vertices.
function turnGarmentMorphs(geometry, axes) {
  const targets = geometry.morphAttributes.position;
  if (!targets?.length) return;
  const ids = geometry.getAttribute("skinIndex"), weights = geometry.getAttribute("skinWeight");
  const transforms = new Float32Array(ids.count * 9);
  for (let i = 0; i < ids.count; i++) {
    for (let k = 0; k < 4; k++) {
      const v = weights.getComponent(i, k);
      if (!v) continue;
      const m = axes[ids.getComponent(i, k)];
      for (let row = 0; row < 3; row++) for (let col = 0; col < 3; col++) {
        transforms[9*i + 3*row + col] += v*m[row][col];
      }
    }
  }
  geometry.morphAttributes.position = targets.map(attr => {
    const data = new Float32Array(attr.count * 3);
    for (let i = 0; i < attr.count; i++) {
      const x = attr.getX(i), y = attr.getY(i), z = attr.getZ(i);
      for (let j = 0; j < 3; j++) {
        const k = 9*i + 3*j;
        data[i*3+j] = transforms[k]*x + transforms[k+1]*y + transforms[k+2]*z;
      }
    }
    return new BufferAttribute(data, 3);
  });
}

export async function bindOriginal(original, motion, hash, signal) {
  const parser = motion.parser;
  const meta = parser.json.asset.extras?.binding;
  if (meta?.original !== hash) throw new Error("Animation attachment does not match the original model");
  const get = index => parser.getDependency("accessor", index);
  const records = new Map(meta.primitives.map(p => [p.mesh + "/" + p.primitive, p]));
  const skeleton = await parser.getDependency("skin", 0);
  const matrices = await get(meta.garmentInverses);
  const garmentSkeleton = new Skeleton(skeleton.bones, skeleton.bones.map((_, i) =>
    new Matrix4().fromArray(matrices.array, 16*i)));
  const lookup = [], masks = [], controls = new Map();
  original.scene.traverse(object => {
    if (!object.isMesh) return;
    const ref = original.parser.associations.get(object);
    const record = records.get(ref?.meshes + "/" + ref?.primitives);
    if (!record || record.count !== object.geometry.attributes.position.count) {
      throw new Error("Original vertex order differs from its animation binding");
    }
    lookup.push({ object, record });
  });
  if (lookup.length !== records.size) throw new Error("Incomplete original model binding");

  // Resolve data before changing the scene. A rapid character switch discards the request here.
  const indices = new Set();
  for (const { record } of lookup) {
    for (const key of ["joints", "weights", "sweaterFaces"]) if (record[key] !== undefined) indices.add(record[key]);
    for (const ix of record.morphs || []) indices.add(ix);
  }
  for (const group of Object.values(meta.faceActions)) for (const [t,v] of Object.values(group)) {
    indices.add(t); indices.add(v);
  }
  const data = new Map(await Promise.all([...indices].map(async i => [i, await get(i)])));
  signal.throwIfAborted();
  original.scene.add(motion.scene);
  original.scene.updateMatrixWorld(true);
  for (const { object, record } of lookup) {
    let mesh = object;
    const geom = mesh.geometry;
    if (record.bone !== undefined) {
      skeleton.bones[record.bone].attach(object);
    } else {
      if (!record.nativeSkin) {
        geom.setAttribute("skinIndex", data.get(record.joints));
        geom.setAttribute("skinWeight", data.get(record.weights));
      }
      mesh = attachSkin(object, skeleton);
    }
    if (record.control) {
      if (record.morphs) {
        geom.morphAttributes.position = record.morphs.map(i => data.get(i));
        geom.morphTargetsRelative = true;
        mesh.updateMorphTargets();
      }
      if (!controls.has(record.control)) {
        const holder = new Object3D();
        holder.name = "Control_" + record.control;
        holder.morphTargetInfluences = Array(mesh.morphTargetInfluences.length).fill(0);
        motion.scene.add(holder);
        controls.set(record.control, holder);
      }
      mesh.morphTargetInfluences = controls.get(record.control).morphTargetInfluences;
    }
    if (record.sweaterFaces !== undefined) masks.push(coveredFaces(geom, data.get(record.sweaterFaces)));
  }
  for (const clip of motion.animations) {
    for (const [name, [t, v, width]] of Object.entries(meta.faceActions[clip.name])) {
      const holder = controls.get(name);
      if (!holder || holder.morphTargetInfluences.length !== width) throw new Error("Invalid facial animation binding");
      clip.tracks.push(new NumberKeyframeTrack(holder.name + ".morphTargetInfluences", data.get(t).array, data.get(v).array));
    }
  }
  return {
    root: skeleton.bones[0], clips: motion.animations,
    sweater(on) { for (const set of masks) set(on); },
    async fit(mesh, part, index) {
      const spec = meta.outfits[part]?.[index];
      const geom = mesh.geometry;
      if (!spec || spec.count !== geom.attributes.position.count ||
          mesh.skeleton.bones.length !== skeleton.bones.length ||
          mesh.skeleton.bones.some((b,i) => b.name !== skeleton.bones[i].name)) {
        throw new Error("Garment does not match this character and stance");
      }
      if (spec.position !== undefined) {
        const [p,n] = await Promise.all([get(spec.position), get(spec.normal)]);
        turnGarmentMorphs(geom, meta.garmentAxes);
        geom.setAttribute("position", p); geom.setAttribute("normal", n);
      }
      if (spec.joints !== undefined) {
        const [j,w] = await Promise.all([get(spec.joints), get(spec.weights)]);
        geom.setAttribute("skinIndex", j); geom.setAttribute("skinWeight", w);
      }
      mesh.bind(garmentSkeleton, mesh.bindMatrix.clone());
    },
    dispose() { garmentSkeleton.dispose(); }
  };
}
