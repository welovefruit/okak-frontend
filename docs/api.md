# 📘 API 문서 (Cocktail Service)

## 📌 공통 규칙

- Base URL: `/api`
- 인증 방식: `Authorization: Bearer {JWT}`
- 응답 공통 포맷

```json
{
"success":true,
"data":{},
"message":""
}

```

- 날짜 포맷: `YYYY-MM-DD HH:mm:ss`

---

# 🔐 Auth / User

## 1️⃣ 로그인 (OAuth)

### `POST /api/auth/login/Oauth/[kakao|google]` (RestfullAPI)

### 📄 설명

구글 / 카카오 OAuth 로그인 후 JWT 발급

---

### 🔸 Request Header

| Key | Value |
| --- | --- |
| Content-Type | application/json |

---

### 🔸 Request Body

```json
{
	"provider":"google | kakao",
	"providerToken":"string"
}

```

| 필드 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| provider | string | O | 로그인 플랫폼 |
| providerToken | string | O | OAuth 토큰 |

---

### 🔹 Response (200)

```json
{
	"success":true,
	"data":{
		"accessToken":"jwt-token"
	},
	"message":""
}

```

---

### ❗ Error

| 상태코드 | 설명 |
| --- | --- |
| 400 | provider 또는 providerToken 누락 |
| 401 | OAuth 토큰이 유효하지 않음 |

```json
{
	"success": false,
	"data": null,
	"message": "provider 또는 providerToken이 누락되었습니다."
}
```

---

## 2️⃣ 내 정보 조회

### `GET /api/users/me`

### 🔸 Response (200)

```json
{
	"success":true,
	"data": {
		"id": 1,
		"nickname": "barfly",
		"email": "blabla@google.com",
		"profileUrl": "https://~",
		"tokenAmount": "token"
	},
	"message": ""
}
```

### ❗ Error

| 상태코드 | 설명 |
| --- | --- |
| 401 | 인증 토큰이 없거나 만료됨 |

```json
{
	"success": false,
	"data": null,
	"message": "인증이 필요합니다."
}
```

---

# 🧂 Ingredient (재료)

## 3️⃣ 전체 재료 조회

### `GET /api/ingredients`

### 🔸 Query Parameter

| 이름 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| type | string | X | ALCOHOL / MIXER / GLASS / GARNISH / LIQUEUR |

---

### 🔹 Response (200)

```json
{
	"success":true,
	"data":[{
			"id": 1,
			"name": "Vodka",
			"type": "ALCOHOL" | "GLASS" | "LIQUEUR" | "MIXER" | "GARNISH",
			"imageUrl": "",
			"abv": 40
	}],
	"message": ""
}
```

### ❗ Error

| 상태코드 | 설명 |
| --- | --- |
| 400 | 유효하지 않은 type 파라미터 |

```json
{
	"success": false,
	"data": null,
	"message": "유효하지 않은 type입니다. (ALCOHOL, MIXER, GLASS, GARNISH, LIQUEUR)"
}
```

---

## 4️⃣ 재료 등록 (수동)

### `POST /api/users/me/ingredients`

### 🔸 Request Body

```json
{
	"ingredientsId": 1
}

```

## 4️⃣ 내 재료 조회

### `GET /api/users/me/ingredients`

### 🔸 Response (200)

```json
{
	"success":true,
	"data":[{
		"id": 1,
		"name": "Vodka",
		"type": "ALCOHOL" | "GLASS" | "LIQUEUR" | "MIXER" | "GARNISH",
		"imageUrl": "",
		"abv": 40
	}...],
	"message":""
}

```

# 🍸 Recipe (레시피)

## 5️⃣ 레시피 리스트

### `GET /api/recipes`

### 🔸 Query Parameter

| 이름 | 설명 |
| --- | --- |
| abvMin | 최소 도수 |
| abvMax | 최대 도수 |
| ingredientIds | 재료 ID 목록 |
| sort | abv / name / popular |

---

### 🔹 Response (200)

```json
{
	"success":true,
	"data": [{
			"id": 1,
			"name": "Mojito",
			"abv": 12,
			"ingredient": {
					"id": 1,
					"name": "Vodka",
					"comment": "",
					"imageUrl": "",
					"type": "ALCOHOL" | "LIQUEUR" | "MIXER" | "GARNISH",
					"subType": "GIN" | "RUM" | "WHISKEY" | "MOCKTAIL" | "TECHNIQUE"
			}
		}
	],
	"message":""
}

```

---

## 6️⃣ 레시피 상세

### `GET /api/recipes/{recipeId}`

### 🔹 Response (200)

```json
{
"success": true,
"data": {
		"id": 1,
		"name": "Mojito",
		"comment": "",
		"imageUrl": "",
		"abv": 12,
		"ingredient": {
				"type": "ALCOHOL" | "LIQUEUR" | "MIXER" | "GARNISH" | "GLASS",
				"amount": "50ml"
		},
		"equipment": {
			  "glass": "HIGHBALL" | "머시기" | "저시기"
		},
		"recipe": {
				"main": ""
		}
	},
"message":""
}

```

---

# 🤖 AI 칵테일 챗봇

## 7️⃣ AI 질문

### `POST /api/ai/chat/[sessionId]`

### 🔸 Request Body

```json
{
	"message": "단 술 추천해줘",
	"imageUrl": "image url",
	"useOwnedIngredients": true
}
```

---

### 🔹Response (403)

```jsx
{
	"success": false,
	"data": {
	}
	"message": "토큰없음~~"
}
```

### 🔹 Response (200)

```json
{
	"success":true,
	"data": {
		"reply":"이런 칵테일을 추천해요",
		"recipeIds":[1,3]
	},
	"message":""
}
```

---

## 8️⃣ AI 토큰 조회

### `GET /api/ai/me/chatTokens/amount`

### 🔹 Response (200)

```json
{
	"success":true,
	"data": {
		"totalTokens" : 5,
		"usedTokens" : 1,
		"remainingTokens" : 4
	},
}
```

---

## 8️⃣ AI 재료 사진 조회

### `POST /api/ai/me/ingredients`

### 🔸 Request Body

```json
{
	"message": "재료에 맞는 레시피 추천해줘",
	"imageUrl": "image url"
}
```

---

### 🔹 Response (200)

```json
{
	"success":true,
	"data": {
		"ingredients" : [
			{
				"name": "Vodka",
				"confidence": 0.97
			},
			{
				"name": "Lime",
				"confidence": 0.89
			},
			{
				"name": "Mint",
				"confidence": 0.76
			}
		],
	},
	"message":""
}
```

---

### 🔹Response (403)

```jsx
{
	"success": false,
	"data": {
	}
	"message": "이미지를 분석할수 없습니다."
}
```

# 📝 Post (자유 게시판)

## 9️⃣ 게시글 작성

### `POST /api/posts`

### 🔸 Request Body

```json
{
	"type": "GIN" | "RUM" | "WHISKEY" | "MOCKTAIL" | "TECHNIQUE" | "DISCUSSION",
	"title": "오늘 만든 칵테일",
	"content": "맛있었어요",
	"imageUrls": ["naver.com", "google.com"],
	"createdAt": "2026-01-03"
}

```

---

## 🔟 게시글 리스트

### `GET /api/posts`

### 🔸 Query

| 이름 | 설명 |
| --- | --- |
| sort | latest / like |
| tag | 태그 ID |

---

### 🔹 Response (200)

```json
{
"success":true,
"data": [{
		"user": {
			"id": 123,
			"profileUrl": "naver.com"
		},
		"type": "GIN" | "RUM" | "WHISKEY" | "MOCKTAIL" | "TECHNIQUE" | "DISCUSSION",
		"title": "미드나잇 정글 버드",
		"content": "다크 럼에 커피 리큐르를 더한 미드나잇 정글 버드입니다...",
		"imageUrls": [],
		"createdAt": "2026-01-03",
		"like": 154,
		"comment": 21
	}],
"message":""
}

```

---

## 6️⃣ 게시글 상세

### `GET /api/posts/{postId}`

### 🔹 Response (200)

```json
{
"success": true,
"data": {
		"userId": "럼러버",
		"type": "GIN" | "RUM" | "WHISKEY" | "MOCKTAIL" | "TECHNIQUE" | "DISCUSSION",
		"title": "미드나잇 정글 버드",
		"contentMid": "다크 럼에 커피 리큐르를 더한 미드나잇 정글 버드입니다...",
		"contentSub": "위스키에 메이플 시럽과 오렌지 비터를 활용한 제 시그니처 칵테일입니다. 스모키한 위스키와 메이플의 달콤함이 정말 환상적으로 어울려요.",
		"imageUrls": [],
		"tagIds": [1, 2],
		"createdAt": "2026-01-03 09:00",
		"like": 154,
		"comment": {
			"user": {
				"id": 123,
				"profileUrl": "naver.com",
				"nickname": "고무장갑맨"
			},
			"createdAt": "2026-01-07",
			"content": "정말 멋진 레시피네요! 저도 한번 시도해봐야겠어요"
		}
	},
"message":""
}

```

---

## 1️⃣1️⃣ 댓글 작성

### `POST /api/posts/{postId}/comments`

### 🔸 Request Body

```json
{
	"content": "메이플 시럽 대신 꿀을 사용해도 될까요"
}

```

---

---

# ❗ 공통 에러 코드

| 코드 | 의미 |
| --- | --- |
| 400 | 잘못된 요청 |
| 401 | 인증 필요 |
| 403 | 권한 없음 |
| 404 | 리소스 없음 |
| 429 | 토큰 초과 |