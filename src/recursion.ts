/**
 * TypeScript 再帰アルゴリズム サンプル集
 */

// ============================================
// 1. 階乗 (Factorial)
// ============================================
function factorial(n: number): number {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

// ============================================
// 2. フィボナッチ数列 (Fibonacci)
// ============================================
function fibonacci(n: number): number {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// メモ化版（効率改善）
function fibonacciMemo(n: number, memo: Map<number, number> = new Map()): number {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  if (memo.has(n)) return memo.get(n)!;

  const result = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
  memo.set(n, result);
  return result;
}

// ============================================
// 3. 配列の合計 (Sum of Array)
// ============================================
function sumArray(arr: number[]): number {
  if (arr.length === 0) return 0;
  return arr[0]! + sumArray(arr.slice(1));
}

// ============================================
// 4. 二分探索 (Binary Search)
// ============================================
function binarySearch(
  arr: number[],
  target: number,
  left: number = 0,
  right: number = arr.length - 1
): number {
  if (left > right) return -1;

  const mid = Math.floor((left + right) / 2);

  if (arr[mid] === target) return mid;
  if (arr[mid]! > target) return binarySearch(arr, target, left, mid - 1);
  return binarySearch(arr, target, mid + 1, right);
}

// ============================================
// 5. クイックソート (Quick Sort)
// ============================================
function quickSort(arr: number[]): number[] {
  if (arr.length <= 1) return arr;

  const pivot = arr[Math.floor(arr.length / 2)]!;
  const left = arr.filter((x) => x < pivot);
  const middle = arr.filter((x) => x === pivot);
  const right = arr.filter((x) => x > pivot);

  return [...quickSort(left), ...middle, ...quickSort(right)];
}

// ============================================
// 6. マージソート (Merge Sort)
// ============================================
function mergeSort(arr: number[]): number[] {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left: number[], right: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i]! <= right[j]!) {
      result.push(left[i++]!);
    } else {
      result.push(right[j++]!);
    }
  }

  return [...result, ...left.slice(i), ...right.slice(j)];
}

// ============================================
// 7. 文字列の反転 (Reverse String)
// ============================================
function reverseString(str: string): string {
  if (str.length <= 1) return str;
  return reverseString(str.slice(1)) + str[0];
}

// ============================================
// 8. 回文判定 (Palindrome Check)
// ============================================
function isPalindrome(str: string): boolean {
  if (str.length <= 1) return true;
  if (str[0] !== str[str.length - 1]) return false;
  return isPalindrome(str.slice(1, -1));
}

// ============================================
// 9. べき乗 (Power)
// ============================================
function power(base: number, exp: number): number {
  if (exp === 0) return 1;
  if (exp < 0) return 1 / power(base, -exp);
  if (exp % 2 === 0) {
    const half = power(base, exp / 2);
    return half * half;
  }
  return base * power(base, exp - 1);
}

// ============================================
// 10. 最大公約数 (GCD - ユークリッドの互除法)
// ============================================
function gcd(a: number, b: number): number {
  if (b === 0) return a;
  return gcd(b, a % b);
}

// ============================================
// 11. ハノイの塔 (Tower of Hanoi)
// ============================================
function hanoi(
  n: number,
  from: string,
  to: string,
  aux: string,
  moves: string[] = []
): string[] {
  if (n === 1) {
    moves.push(`${from} -> ${to}`);
    return moves;
  }

  hanoi(n - 1, from, aux, to, moves);
  moves.push(`${from} -> ${to}`);
  hanoi(n - 1, aux, to, from, moves);

  return moves;
}

// ============================================
// 12. ディレクトリ構造の走査（ツリー構造）
// ============================================
interface TreeNode {
  name: string;
  children?: TreeNode[];
}

function printTree(node: TreeNode, indent: string = ""): void {
  console.log(`${indent}${node.name}`);
  if (node.children) {
    for (const child of node.children) {
      printTree(child, indent + "  ");
    }
  }
}

// ============================================
// 13. 順列の生成 (Permutations)
// ============================================
function permutations<T>(arr: T[]): T[][] {
  if (arr.length <= 1) return [arr];

  const result: T[][] = [];
  for (let i = 0; i < arr.length; i++) {
    const current = arr[i]!;
    const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
    const perms = permutations(rest);
    for (const perm of perms) {
      result.push([current, ...perm]);
    }
  }

  return result;
}

// ============================================
// デモ実行
// ============================================
console.log("=== 再帰アルゴリズム サンプル ===\n");

console.log("1. 階乗");
console.log(`   5! = ${factorial(5)}`);

console.log("\n2. フィボナッチ数列");
console.log(`   fib(10) = ${fibonacci(10)}`);
console.log(`   fib(40) メモ化版 = ${fibonacciMemo(40)}`);

console.log("\n3. 配列の合計");
console.log(`   sum([1,2,3,4,5]) = ${sumArray([1, 2, 3, 4, 5])}`);

console.log("\n4. 二分探索");
const sortedArr = [1, 3, 5, 7, 9, 11, 13];
console.log(`   配列: [${sortedArr}]`);
console.log(`   7の位置: ${binarySearch(sortedArr, 7)}`);

console.log("\n5. クイックソート");
console.log(`   [3,1,4,1,5,9,2,6] -> [${quickSort([3, 1, 4, 1, 5, 9, 2, 6])}]`);

console.log("\n6. マージソート");
console.log(`   [3,1,4,1,5,9,2,6] -> [${mergeSort([3, 1, 4, 1, 5, 9, 2, 6])}]`);

console.log("\n7. 文字列の反転");
console.log(`   "hello" -> "${reverseString("hello")}"`);

console.log("\n8. 回文判定");
console.log(`   "radar" は回文? ${isPalindrome("radar")}`);
console.log(`   "hello" は回文? ${isPalindrome("hello")}`);

console.log("\n9. べき乗");
console.log(`   2^10 = ${power(2, 10)}`);

console.log("\n10. 最大公約数");
console.log(`   gcd(48, 18) = ${gcd(48, 18)}`);

console.log("\n11. ハノイの塔 (3枚)");
const moves = hanoi(3, "A", "C", "B");
console.log(`   移動回数: ${moves.length}`);
moves.forEach((move, i) => console.log(`   ${i + 1}. ${move}`));

console.log("\n12. ツリー構造の走査");
const tree: TreeNode = {
  name: "root",
  children: [
    {
      name: "src",
      children: [{ name: "index.ts" }, { name: "utils.ts" }],
    },
    { name: "package.json" },
  ],
};
printTree(tree);

console.log("\n13. 順列の生成");
console.log(`   [1,2,3] の順列:`);
permutations([1, 2, 3]).forEach((p) => console.log(`   [${p}]`));
