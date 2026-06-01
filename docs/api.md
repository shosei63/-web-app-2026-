# API仕様

## POST /api/condition

説明：ユーザーのメンタル状態を送信する

リクエスト：

```json
{
  "username": "suzuki",
  "mood": "happy",
  "comment": "今日はよく眠れた"
}
```

レスポンス：

```json
{
  "username": "suzuki",
  "mood": "happy",
  "comment": "今日はよく眠れた"
}
```

---

## GET /api/condition

説明：メンタル状態の一覧を取得する

レスポンス：

```json
[
  {
    "id": 1,
    "username": "suzuki",
    "mood": "happy",
    "comment": "今日はよく眠れた"
  }
]
```
