export type AngleMode = "deg" | "rad";

const FUNCTIONS = new Set([
  "sin",
  "cos",
  "tan",
  "asin",
  "acos",
  "atan",
  "log",
  "ln",
  "sqrt",
  "abs",
  "exp",
]);

const CONSTANTS: Record<string, number> = {
  pi: Math.PI,
  π: Math.PI,
  e: Math.E,
  τ: Math.PI * 2,
};

type Token =
  | { type: "num"; value: number }
  | { type: "op"; value: string }
  | { type: "lparen" }
  | { type: "rparen" }
  | { type: "comma" }
  | { type: "fn"; value: string }
  | { type: "ident"; value: string };

const PRECEDENCE: Record<string, number> = {
  "+": 1,
  "-": 1,
  "*": 2,
  "/": 2,
  "%": 2,
  "^": 4,
  "u-": 5,
  "!": 6,
};

const RIGHT_ASSOC = new Set(["^", "u-"]);

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const src = input
    .replace(/\s+/g, "")
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-");

  while (i < src.length) {
    const ch = src[i];

    if (/[0-9.]/.test(ch)) {
      let j = i;
      while (j < src.length && /[0-9.]/.test(src[j])) j++;
      const numStr = src.slice(i, j);
      const num = Number(numStr);
      if (!Number.isFinite(num)) throw new Error(`Invalid number: ${numStr}`);
      tokens.push({ type: "num", value: num });
      i = j;
      continue;
    }

    if (/[a-zA-Zπτ]/.test(ch)) {
      let j = i;
      while (j < src.length && /[a-zA-Zπτ]/.test(src[j])) j++;
      const word = src.slice(i, j);
      if (FUNCTIONS.has(word)) {
        tokens.push({ type: "fn", value: word });
      } else {
        tokens.push({ type: "ident", value: word });
      }
      i = j;
      continue;
    }

    if (ch === "(") {
      tokens.push({ type: "lparen" });
      i++;
      continue;
    }
    if (ch === ")") {
      tokens.push({ type: "rparen" });
      i++;
      continue;
    }
    if (ch === ",") {
      tokens.push({ type: "comma" });
      i++;
      continue;
    }

    if ("+-*/%^!".includes(ch)) {
      tokens.push({ type: "op", value: ch });
      i++;
      continue;
    }

    throw new Error(`Unexpected character: ${ch}`);
  }

  return tokens;
}

function toRPN(tokens: Token[]): Token[] {
  const output: Token[] = [];
  const stack: Token[] = [];
  let prev: Token | null = null;

  for (const tok of tokens) {
    if (tok.type === "num" || tok.type === "ident") {
      output.push(tok);
    } else if (tok.type === "fn") {
      stack.push(tok);
    } else if (tok.type === "comma") {
      while (stack.length && stack[stack.length - 1].type !== "lparen") {
        const popped = stack.pop();
        if (popped) output.push(popped);
      }
    } else if (tok.type === "op") {
      let opVal = tok.value;
      const isUnary =
        opVal === "-" &&
        (prev === null ||
          prev.type === "op" ||
          prev.type === "lparen" ||
          prev.type === "comma");
      if (isUnary) opVal = "u-";

      while (stack.length) {
        const top = stack[stack.length - 1];
        if (top.type === "fn") {
          const popped = stack.pop();
          if (popped) output.push(popped);
        } else if (top.type === "op") {
          const topPrec = PRECEDENCE[top.value] ?? 0;
          const curPrec = PRECEDENCE[opVal] ?? 0;
          if (
            topPrec > curPrec ||
            (topPrec === curPrec && !RIGHT_ASSOC.has(opVal))
          ) {
            const popped = stack.pop();
            if (popped) output.push(popped);
          } else break;
        } else break;
      }
      stack.push({ type: "op", value: opVal });
    } else if (tok.type === "lparen") {
      stack.push(tok);
    } else if (tok.type === "rparen") {
      while (stack.length && stack[stack.length - 1].type !== "lparen") {
        const popped = stack.pop();
        if (popped) output.push(popped);
      }
      if (!stack.length) throw new Error("Mismatched parentheses");
      stack.pop();
      if (stack.length && stack[stack.length - 1].type === "fn") {
        const popped = stack.pop();
        if (popped) output.push(popped);
      }
    }
    prev = tok;
  }

  while (stack.length) {
    const top = stack.pop();
    if (!top) break;
    if (top.type === "lparen" || top.type === "rparen") {
      throw new Error("Mismatched parentheses");
    }
    output.push(top);
  }

  return output;
}

function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n))
    throw new Error("Factorial requires non-negative integer");
  if (n > 170) return Infinity;
  let r = 1;
  for (let k = 2; k <= n; k++) r *= k;
  return r;
}

function applyFn(name: string, x: number, mode: AngleMode): number {
  const toRad = (v: number) => (mode === "deg" ? (v * Math.PI) / 180 : v);
  const fromRad = (v: number) => (mode === "deg" ? (v * 180) / Math.PI : v);
  switch (name) {
    case "sin":
      return Math.sin(toRad(x));
    case "cos":
      return Math.cos(toRad(x));
    case "tan":
      return Math.tan(toRad(x));
    case "asin":
      return fromRad(Math.asin(x));
    case "acos":
      return fromRad(Math.acos(x));
    case "atan":
      return fromRad(Math.atan(x));
    case "log":
      return Math.log10(x);
    case "ln":
      return Math.log(x);
    case "sqrt":
      return Math.sqrt(x);
    case "abs":
      return Math.abs(x);
    case "exp":
      return Math.exp(x);
    default:
      throw new Error(`Unknown function: ${name}`);
  }
}

function evalRPN(rpn: Token[], mode: AngleMode, memory: number): number {
  const stack: number[] = [];
  for (const tok of rpn) {
    if (tok.type === "num") {
      stack.push(tok.value);
    } else if (tok.type === "ident") {
      const lower = tok.value.toLowerCase();
      if (lower === "ans" || lower === "m") {
        stack.push(memory);
      } else if (lower in CONSTANTS) {
        stack.push(CONSTANTS[lower]);
      } else if (tok.value in CONSTANTS) {
        stack.push(CONSTANTS[tok.value]);
      } else {
        throw new Error(`Unknown identifier: ${tok.value}`);
      }
    } else if (tok.type === "fn") {
      const a = stack.pop();
      if (a === undefined) throw new Error("Bad expression");
      stack.push(applyFn(tok.value, a, mode));
    } else if (tok.type === "op") {
      if (tok.value === "u-") {
        const a = stack.pop();
        if (a === undefined) throw new Error("Bad expression");
        stack.push(-a);
      } else if (tok.value === "!") {
        const a = stack.pop();
        if (a === undefined) throw new Error("Bad expression");
        stack.push(factorial(a));
      } else {
        const b = stack.pop();
        const a = stack.pop();
        if (a === undefined || b === undefined)
          throw new Error("Bad expression");
        switch (tok.value) {
          case "+":
            stack.push(a + b);
            break;
          case "-":
            stack.push(a - b);
            break;
          case "*":
            stack.push(a * b);
            break;
          case "/":
            if (b === 0) throw new Error("Division by zero");
            stack.push(a / b);
            break;
          case "%":
            stack.push(a % b);
            break;
          case "^":
            stack.push(a ** b);
            break;
        }
      }
    }
  }
  if (stack.length !== 1) throw new Error("Bad expression");
  return stack[0];
}

export function evaluate(
  expression: string,
  mode: AngleMode = "rad",
  memory = 0,
): number {
  if (!expression.trim()) throw new Error("Empty expression");
  const tokens = tokenize(expression);
  const rpn = toRPN(tokens);
  const result = evalRPN(rpn, mode, memory);
  if (!Number.isFinite(result)) throw new Error("Result is not finite");
  return result;
}

export function safeEvaluate(
  expression: string,
  mode: AngleMode = "rad",
  memory = 0,
): { ok: true; value: number } | { ok: false; error: string } {
  try {
    return { ok: true, value: evaluate(expression, mode, memory) };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Error" };
  }
}

export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return n > 0 ? "∞" : "-∞";
  if (n === 0) return "0";
  const abs = Math.abs(n);
  if (abs >= 1e15 || (abs > 0 && abs < 1e-9)) {
    return n.toExponential(8).replace(/\.?0+e/, "e");
  }
  const rounded = Math.round(n * 1e12) / 1e12;
  const str = rounded.toString();
  if (str.includes(".")) {
    return str.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  }
  return str;
}

export function prettyExpression(expr: string): string {
  return expr
    .replace(/\*/g, "×")
    .replace(/\//g, "÷")
    .replace(/\bpi\b/gi, "π")
    .replace(/\bsqrt\b/g, "√");
}
