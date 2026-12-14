import { chromium } from 'playwright'
import { existsSync } from 'node:fs'
const local=process.env.CHROMIUM_PATH||process.env.HOME+'/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell'
export function startBrowser(){
  return chromium.launch({executablePath:existsSync(local)?local:undefined,args:process.platform==='darwin'&&!process.env.SOFTWARE?['--enable-gpu','--use-angle=metal']:['--enable-unsafe-swiftshader']})
}
