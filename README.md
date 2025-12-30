# TypeScript 再帰アルゴリズム サンプル集

TypeScriptで実装した再帰アルゴリズムのサンプル集です。

## セットアップ

```bash
npm install
```

## 実行

```bash
npm start
```

## 収録アルゴリズム

| # | アルゴリズム | 説明 |
|---|------------|------|
| 1 | 階乗 (Factorial) | n! を計算 |
| 2 | フィボナッチ数列 (Fibonacci) | 通常版とメモ化版 |
| 3 | 配列の合計 (Sum of Array) | 再帰で配列要素を合計 |
| 4 | 二分探索 (Binary Search) | ソート済み配列から値を検索 |
| 5 | クイックソート (Quick Sort) | 分割統治法によるソート |
| 6 | マージソート (Merge Sort) | 分割統治法によるソート |
| 7 | 文字列の反転 (Reverse String) | 文字列を逆順に |
| 8 | 回文判定 (Palindrome Check) | 回文かどうかを判定 |
| 9 | べき乗 (Power) | 高速べき乗計算 |
| 10 | 最大公約数 (GCD) | ユークリッドの互除法 |
| 11 | ハノイの塔 (Tower of Hanoi) | パズルの解法を出力 |
| 12 | ツリー走査 (Tree Traversal) | 木構造を再帰的に出力 |
| 13 | 順列の生成 (Permutations) | 配列の全順列を生成 |

## 再帰の基本構造

```typescript
function recursive(input) {
  // 1. 基底条件（再帰の終了条件）
  if (終了条件) {
    return 基底値;
  }

  // 2. 再帰呼び出し（問題を小さくして自分自身を呼ぶ）
  return recursive(より小さい入力);
}
```

## 例: 階乗

```typescript
function factorial(n: number): number {
  if (n <= 1) return 1;           // 基底条件
  return n * factorial(n - 1);    // 再帰呼び出し
}

// factorial(5) の計算過程:
// factorial(5) = 5 * factorial(4)
//              = 5 * 4 * factorial(3)
//              = 5 * 4 * 3 * factorial(2)
//              = 5 * 4 * 3 * 2 * factorial(1)
//              = 5 * 4 * 3 * 2 * 1
//              = 120
```

## 例: フィボナッチ（メモ化）

```typescript
function fibonacciMemo(
  n: number,
  memo: Map<number, number> = new Map()
): number {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  if (memo.has(n)) return memo.get(n)!;

  const result = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
  memo.set(n, result);
  return result;
}
```

メモ化により、同じ計算の重複を避けて効率化できます。
