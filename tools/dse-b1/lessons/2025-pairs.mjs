// One-based passage records. Each group consumes [English lines, Chinese lines].
// Dr. cuts the English sentence in two, including where line counts look equal in A ¶6–7.
// The comments in B2 include date and author in the first English line.
export default {
  a: {
    2: [[1,1],[1,1],[2,1]],
    3: [[2,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1]],
    6: [[2,1],[1,1],[1,2],[1,1],[1,1]],
    7: [[2,2],[1,1],[1,1]]
  },
  b2: {
    1: [[1,1],[1,1],[1,1],[1,2]],
    2: [[1,1],[2,1],[1,1],[1,1]],
    3: [[1,1],[2,1]],
    5: [[1,2],[1,1],[1,1],[1,1],[1,1]],
    7: [[1,1],[1,1],[1,1],[1,1],[2,1]],
    9: [[1,1],[1,2],[1,1],[1,2]],
    10: [[1,1],[1,1],[1,1],[1,2]],
    12: [[1,2],[1,1]],
    13: [[1,2]],
    14: [[1,2],[2,1]],
    15: [[1,2]]
  }
};
