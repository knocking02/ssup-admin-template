#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** 기본 설정 */
const PROJECT_PREFIX = "kosme";
const DEFAULT_PORT = 8081;

/** 출력 색상 */
const COLOR = {
  red: "\x1b[31m",
  green: "\x1b[32m",
  cyan: "\x1b[36m",
  reset: "\x1b[0m",
};

/** 오류 메시지 */
function printError(message) {
  console.error(`${COLOR.red}[오류] ${message}${COLOR.reset}`);
}

/** 완료 메시지 */
function printSuccess(message) {
  console.log(`${COLOR.green}[완료] ${message}${COLOR.reset}`);
}

/** 업무 코드 유효성 검사 */
function validateAppCode(appCode) {
  if (!appCode || !/^[a-z][a-z0-9-]*$/.test(appCode)) {
    return "업무 코드는 영문 소문자, 숫자, 하이픈으로 입력해 주세요.";
  }

  const projectName = `${PROJECT_PREFIX}-${appCode}`;
  const targetDir = path.resolve(process.cwd(), projectName);

  if (fs.existsSync(targetDir)) {
    return (
      `이미 존재하는 프로젝트입니다.\n` +
      `프로젝트명 : ${projectName}\n` +
      `프로젝트 경로 : ${targetDir}\n` +
      `다른 업무 코드를 입력해 주세요.`
    );
  }

  return null;
}

/** 포트 번호 유효성 검사 */
function validatePort(portInput) {
  if (!/^\d+$/.test(portInput)) {
    return "포트 번호는 숫자로 입력해 주세요.";
  }

  const port = Number(portInput);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    return "포트 번호는 1 ~ 65535 사이로 입력해 주세요.";
  }

  return null;
}

/** 업무 코드 입력 */
async function inputAppCode(rl, initialValue) {
  let appCode = initialValue;

  while (true) {
    if (appCode === undefined) {
      appCode = await rl.question("업무 코드 입력 : ");
    }

    appCode = appCode.trim();

    const error = validateAppCode(appCode);

    if (!error) {
      return appCode;
    }

    printError(error);
    console.log("");

    appCode = undefined;
  }
}

/** 개발 포트 입력 */
async function inputPort(rl, initialValue) {
  let portInput = initialValue;

  while (true) {
    if (portInput === undefined) {
      portInput = await rl.question(
        `개발 포트 입력 (기본값: ${DEFAULT_PORT}) : `,
      );
    }

    portInput = portInput.trim() || String(DEFAULT_PORT);

    const error = validatePort(portInput);

    if (!error) {
      return Number(portInput);
    }

    printError(error);
    console.log("");

    portInput = undefined;
  }
}

/** 환경변수 수정 또는 추가 */
function setEnvValue(content, key, value) {
  const regex = new RegExp(`^${key}=.*$`, "m");

  if (regex.test(content)) {
    return content.replace(regex, `${key}=${value}`);
  }

  return `${content.trimEnd()}\n${key}=${value}\n`;
}

/** CLI 실행 */
async function main() {
  // 1. 명령어 인자 처리
  const { values, positionals } = parseArgs({
    options: {
      port: {
        type: "string",
      },
    },
    allowPositionals: true,
  });

  if (positionals.length > 1) {
    throw new Error("업무 코드는 하나만 입력해 주세요.");
  }

  console.log(`${COLOR.cyan}`);
  console.log("========================================");
  console.log(" 중진공 차세대 업무 프로젝트 생성 CLI");
  console.log("========================================");
  console.log(`${COLOR.reset}`);

  // 2. 업무 코드 및 포트 입력
  const rl = createInterface({
    input: stdin,
    output: stdout,
  });

  let appCode;
  let port;

  try {
    appCode = await inputAppCode(rl, positionals[0]);
    port = await inputPort(rl, values.port);
  } finally {
    rl.close();
  }

  // 3. 프로젝트명 및 경로 설정
  const projectName = `${PROJECT_PREFIX}-${appCode}`;

  const templateDir = path.resolve(__dirname, "../templates/admin");

  const targetDir = path.resolve(process.cwd(), projectName);

  // 4. 템플릿 및 중복 폴더 최종 검사
  if (!fs.existsSync(templateDir)) {
    throw new Error("표준 템플릿이 존재하지 않습니다.");
  }

  if (fs.existsSync(targetDir)) {
    throw new Error(`${projectName} 프로젝트가 이미 존재합니다.`);
  }

  console.log("\n----------------------------------------");
  console.log(`프로젝트명 : ${projectName}`);
  console.log(`업무 코드  : ${appCode}`);
  console.log(`개발 포트  : ${port}`);
  console.log(`생성 경로  : ${targetDir}`);
  console.log("----------------------------------------\n");

  console.log("프로젝트 생성을 시작합니다.\n");

  // 5. 템플릿 복사
  const excludes = [
    "node_modules",
    "dist",
    ".git",
    "pnpm-lock.yaml",
    ".env.local",
    ".env.development.local",
    ".env.production.local",
  ];

  fs.cpSync(templateDir, targetDir, {
    recursive: true,
    force: false,
    errorOnExist: true,
    filter: (src) => !excludes.includes(path.basename(src)),
  });

  printSuccess("표준 템플릿 복사");

  // 6. package.json 수정
  const packagePath = path.join(targetDir, "package.json");

  const packageJson = JSON.parse(fs.readFileSync(packagePath, "utf-8"));

  packageJson.name = projectName;

  // 로컬 공통 라이브러리 연결
  packageJson.dependencies["@kosme/common"] = "link:../kosme-common";

  fs.writeFileSync(
    packagePath,
    JSON.stringify(packageJson, null, 2) + "\n",
    "utf-8",
  );

  printSuccess("package.json 설정");

  // 7. 환경변수 수정
  const envFiles = [".env.development", ".env.production"];

  for (const file of envFiles) {
    const envPath = path.join(targetDir, file);

    if (!fs.existsSync(envPath)) continue;

    let content = fs.readFileSync(envPath, "utf-8");

    content = setEnvValue(content, "VITE_APP_CODE", appCode);

    if (file === ".env.development") {
      content = setEnvValue(content, "VITE_PORT", port);
    }

    fs.writeFileSync(envPath, content, "utf-8");
  }

  printSuccess("환경변수 설정");

  // 8. 생성 완료
  console.log(`${COLOR.green}`);
  console.log("========================================");
  console.log(" 프로젝트 생성이 완료되었습니다.");
  console.log("========================================");
  console.log(`${COLOR.reset}`);

  console.log("다음 명령어를 실행해 주세요.\n");

  console.log(`  cd ${projectName}`);
  console.log("  pnpm install");
  console.log("  pnpm dev");

  console.log(`\n접속 주소 : http://localhost:${port}/\n`);
}

/** CLI 시작 */
try {
  await main();
} catch (error) {
  printError(error.message);
  process.exitCode = 1;
}
