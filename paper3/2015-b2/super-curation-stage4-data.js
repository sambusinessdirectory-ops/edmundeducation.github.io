(() => {
  'use strict';
  window.EDMUND_2015_B2_STAGE4 = Object.freeze({
  "schemaVersion": 1,
  "version": "2015-b2-stage4-v1.2",
  "generatedFrom": "2015_B2_Fact_Line_Deep_Analysis.md",
  "generatedFromSha256": "904c852fd89c0ffb13f068705540ed76564d552ec3735f22c00d90faad60bcaa",
  "scope": {
    "included": "Ultimatum information page through UK news transcript, plus one grouped repeated Data File footer unit.",
    "excluded": "Situation, contents page, listening note sheet, Malcolm boss letter, official conference-call podcast, official marking validation and model writing.",
    "unitCount": 206
  },
  "evidenceTypes": {
    "1": "Task A usable content",
    "2": "Task B usable content",
    "3": "Task C usable content",
    "4": "Semantic relevance, tone, purpose or relationship",
    "5": "Instruction, update, correction or decision-changing clue",
    "6": "Noise, distraction, rejected suggestion or unusable material"
  },
  "sources": [
    {
      "id": "ultimatum-information",
      "order": 1,
      "printedPage": 4,
      "readerPage": 4,
      "title": "Information page for Ultimatum Products",
      "documentType": "供應商資料頁",
      "sectionSelector": "#page-4 .bubble-email",
      "writer": "Ultimatum Products",
      "audience": "Prospective manufacturing customers",
      "date": "Not printed",
      "initialTasks": [
        "A"
      ],
      "revisedTasks": [
        "A"
      ],
      "chronologyAffectsMeaning": false,
      "references": [
        "Boss letter directs Starsky to use this page for what the enquiry must include."
      ],
      "obsoleteOrCorrected": "No; requirements remain current, while promotional claims are non-answer material."
    },
    {
      "id": "bubblegum-myface",
      "order": 2,
      "printedPage": 5,
      "readerPage": 5,
      "title": "Bubblegum MyFace Page",
      "documentType": "社交平台專頁",
      "sectionSelector": "#page-5 .bubble-myface",
      "writer": "Bubblegum and fan commenters",
      "audience": "Bubblegum fans",
      "date": "Relative marker: 8 days ago",
      "initialTasks": [
        "A"
      ],
      "revisedTasks": [
        "A"
      ],
      "chronologyAffectsMeaning": true,
      "references": [
        "Boss letter says to use popularity and comment suggestions; Stage 3 supplies final merchandise decisions."
      ],
      "obsoleteOrCorrected": "Yes; votes and comments are candidate evidence, while rejected products and Stage 3 final decisions control selection."
    },
    {
      "id": "anca-email",
      "order": 3,
      "printedPage": 6,
      "readerPage": 6,
      "title": "Email from Anca Ma to Starsky Chung",
      "documentType": "回覆電郵連原查詢",
      "sectionSelector": "#page-6 .bubble-email",
      "writer": "Anca Ma, with quoted Starsky Chung message",
      "audience": "Starsky Chung / Anca Ma",
      "date": "10 April 2015; quoted enquiry 2 April 2015",
      "initialTasks": [
        "B"
      ],
      "revisedTasks": [
        "B"
      ],
      "chronologyAffectsMeaning": true,
      "references": [
        "Reply follows the 2 April enquiry and controls the questions the follow-up email must answer."
      ],
      "obsoleteOrCorrected": "Yes; the original enquiry is earlier context, and the board remains undecided pending further information."
    },
    {
      "id": "hket-article",
      "order": 4,
      "printedPage": 7,
      "readerPage": 7,
      "title": "Article from The Hong Kong Economic Times",
      "documentType": "報章文章連調查表格及圖表",
      "sectionSelector": "#page-7 .bubble-newspaper",
      "writer": "The Hong Kong Economic Times / Harold Tam",
      "audience": "Newspaper readers",
      "date": "Not printed",
      "initialTasks": [
        "B"
      ],
      "revisedTasks": [
        "B"
      ],
      "chronologyAffectsMeaning": false,
      "references": [
        "Anca asks for a specific-location and tourism benefit; this article supplies the evidence."
      ],
      "obsoleteOrCorrected": "No; table and chart must be interpreted without inventing unprinted percentages."
    },
    {
      "id": "skype-chat",
      "order": 5,
      "printedPage": 8,
      "readerPage": 8,
      "title": "Skype chat between Eduardo de Luca and Malcolm Parker",
      "documentType": "即時通訊對話",
      "sectionSelector": "#page-8 .bubble-skype",
      "writer": "Eduardo de Luca and Malcolm Parker",
      "audience": "Each other",
      "date": "Monday, 13 April 2015",
      "initialTasks": [
        "B"
      ],
      "revisedTasks": [
        "B",
        "C"
      ],
      "chronologyAffectsMeaning": true,
      "references": [
        "Continues the Anca thread, points to the equipment email, then adds Task C character rebuttal evidence."
      ],
      "obsoleteOrCorrected": "Yes; New York security figures are not Hong Kong plans, proposals remain unapproved, and an unsupported accusation against the photographer is rejected."
    },
    {
      "id": "gossip-week",
      "order": 6,
      "printedPage": 9,
      "readerPage": 9,
      "title": "Article from Gossip Week magazine",
      "documentType": "雜誌報道",
      "sectionSelector": "#page-9 .bubble-gossip",
      "writer": "Bob Murdoch / Ruari King claims",
      "audience": "Gossip Week readers",
      "date": "14 March 2015, 8:35pm GMT",
      "initialTasks": [
        "C"
      ],
      "revisedTasks": [
        "C"
      ],
      "chronologyAffectsMeaning": true,
      "references": [
        "Boss letter requires a response to these claims; later chat and news-transcript evidence challenge them."
      ],
      "obsoleteOrCorrected": "Yes; contested allegations must retain source attribution and be paired with later rebuttal evidence."
    },
    {
      "id": "equipment-email",
      "order": 7,
      "printedPage": 9,
      "readerPage": 9,
      "title": "Email from Eduardo de Luca to Malcolm Parker",
      "documentType": "設備清單電郵",
      "sectionSelector": "#page-9 .bubble-gossip",
      "writer": "Eduardo de Luca",
      "audience": "Malcolm Parker",
      "date": "13 April 2015",
      "initialTasks": [
        "B"
      ],
      "revisedTasks": [
        "B"
      ],
      "chronologyAffectsMeaning": true,
      "references": [
        "Skype chat explicitly requests this list; it answers Anca’s over-40kg equipment question."
      ],
      "obsoleteOrCorrected": "No; the table is the precise current equipment source, but only rows over 40kg answer the concern."
    },
    {
      "id": "uk-news-transcript",
      "order": 8,
      "printedPage": 10,
      "readerPage": 10,
      "title": "Extract of transcript of UK news programme A Closer Look at the Week’s News",
      "documentType": "新聞節目謄本",
      "sectionSelector": "#page-10 .bubble-transcript",
      "writer": "Reporter and interview speakers",
      "audience": "Television viewers",
      "date": "Not printed",
      "initialTasks": [
        "C"
      ],
      "revisedTasks": [
        "C"
      ],
      "chronologyAffectsMeaning": false,
      "references": [
        "Supplies two similar celebrity incidents and Mark’s competing account; direct quotation remains prohibited."
      ],
      "obsoleteOrCorrected": "Yes; Mark’s account rebuts Gossip Week claims, while reporter inference must not be overstated as proven fact."
    },
    {
      "id": "data-file-footer",
      "order": 9,
      "printedPage": "1-10",
      "readerPage": "1-10",
      "title": "Repeated Data File footer",
      "documentType": "重複頁面家具",
      "sectionSelector": ".paper-page[data-kind=\"data\"]",
      "writer": "HKEAA",
      "audience": "Candidate",
      "date": "2015 examination",
      "initialTasks": [],
      "revisedTasks": [],
      "chronologyAffectsMeaning": false,
      "references": [
        "Grouped once because it repeats the same navigation/source-boundary function."
      ],
      "obsoleteOrCorrected": "Not answer evidence; it is retained only as a grouped rejected visual unit."
    }
  ],
  "chronology": [
    {
      "date": "13 March 2015",
      "event": "Mark Nelson / Ruari King incident",
      "effect": "Derived from “yesterday” in the 14 March report; contested claims require attribution."
    },
    {
      "date": "14 March 2015",
      "event": "Gossip Week article published",
      "effect": "Creates the claims later challenged by the 13 April chat and UK news transcript."
    },
    {
      "date": "2 April 2015",
      "event": "Starsky’s initial Anca Ma enquiry",
      "effect": "Earlier message in the thread; it establishes the requested place and 19 May date."
    },
    {
      "date": "10 April 2015",
      "event": "Anca Ma reply",
      "effect": "Board remains undecided and requests benefits, disruption/security and over-40kg equipment details."
    },
    {
      "date": "13 April 2015",
      "event": "Eduardo / Malcolm Skype chat and equipment email",
      "effect": "Supplies proposed safeguards, filming hours, whole-building closure, equipment weights and Task C rebuttal evidence."
    },
    {
      "date": "Beginning / first week of May",
      "event": "Merchandise deadline from Stage 3",
      "effect": "Preserved listening evidence; it controls the supplier enquiry but is not re-curated in Stage 4."
    },
    {
      "date": "19 May 2015",
      "event": "Proposed Peak Sky Deck filming",
      "effect": "Planned date only; approval is still being sought."
    }
  ],
  "classificationRevisions": [
    {
      "sourceId": "skype-chat",
      "initial": [
        "B"
      ],
      "revised": [
        "B",
        "C"
      ],
      "boundaryStepId": "2015-data-skype-chat-is-he-really-so-violent",
      "reason": "Reading reaches the Mark Nelson exchange, adding Task C evidence while preserving the earlier Task B classification."
    }
  ],
  "units": [
    {
      "id": "2015-data-ultimatum-information-information-page-for-ultimatum-products",
      "sourceId": "ultimatum-information",
      "printedPage": 4,
      "readerPage": 4,
      "sectionSelector": "#page-4 .bubble-email",
      "scopeSelector": "#page-4 .bubble-email > h2:nth-of-type(2)",
      "targetSelector": null,
      "heading": "Information page for Ultimatum Products",
      "exactPhrase": "“Information page for Ultimatum Products”",
      "normalizedPhrase": "information page for ultimatum products",
      "translation": "「Ultimatum Products 資料頁。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-ultimatum-information-information-page-for-ultimatum-products",
      "tasks": [
        "A"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 8 供應商要求",
      "decision": "只作指路",
      "explanation": "以下內容由製造商說明查詢電郵需要提供甚麼資料。",
      "usefulness": "它把一般公司介紹與具體 enquiry requirements 放在同一來源框架內。",
      "rationale": "標題沒有訂單意思，只確立來源。",
      "answerHandling": "不把資料頁名稱寫入正文；直接遵從其要求。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "以下內容由製造商說明查詢電郵需要提供甚麼資料。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它把一般公司介紹與具體 enquiry requirements 放在同一來源框架內。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "標題沒有訂單意思，只確立來源。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不把資料頁名稱寫入正文；直接遵從其要求。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-ultimatum-information-information-page-for-ultimatum-products",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 1,
      "sourceUnitOrder": 0,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-ultimatum-information-thank-you-for-your-interest",
      "sourceId": "ultimatum-information",
      "printedPage": 4,
      "readerPage": 4,
      "sectionSelector": "#page-4 .bubble-email",
      "scopeSelector": "#page-4 .ultimatum-window",
      "targetSelector": null,
      "heading": "Thank you for your interest…",
      "exactPhrase": "“Thank you for your interest in our services.”",
      "normalizedPhrase": "thank you for your interest in our services",
      "translation": "「感謝你對本公司服務感興趣。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-ultimatum-information-thank-you-for-your-interest",
      "tasks": [
        "A"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／供應商禮貌開場",
      "decision": "不寫入答案",
      "explanation": "Ultimatum 向潛在客戶作一般禮貌回應。",
      "usefulness": "它只屬資料頁的商業語氣，沒有訂單要求。",
      "rationale": "Starsky 是來函者，不應反過來複製供應商的謝語；刪去後所有 Task 8 內容仍完整。",
      "answerHandling": "省略，可用自己的禮貌開場說明查詢目的。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Ultimatum 向潛在客戶作一般禮貌回應。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它只屬資料頁的商業語氣，沒有訂單要求。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Starsky 是來函者，不應反過來複製供應商的謝語；刪去後所有 Task 8 內容仍完整。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "省略，可用自己的禮貌開場說明查詢目的。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-ultimatum-information-thank-you-for-your-interest",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 1,
      "sourceUnitOrder": 1,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-ultimatum-information-manufacture-a-wide-range-of-high-quality-products",
      "sourceId": "ultimatum-information",
      "printedPage": 4,
      "readerPage": 4,
      "sectionSelector": "#page-4 .bubble-email",
      "scopeSelector": "#page-4 .ultimatum-window",
      "targetSelector": null,
      "heading": "manufacture a wide range of high quality products",
      "exactPhrase": "“Ultimatum Products can manufacture a wide range of high quality products for retail”",
      "normalizedPhrase": "ultimatum products can manufacture a wide range of high quality products for retail",
      "translation": "「Ultimatum Products 可製造多種供零售的優質產品。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-ultimatum-information-manufacture-a-wide-range-of-high-quality-products",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／公司能力",
      "decision": "不寫入答案",
      "explanation": "供應商自稱可製造多類零售商品。",
      "usefulness": "它解釋為何可向同一公司查詢多款紀念品。",
      "rationale": "這是對方已知的自我介紹，不能替代具體產品和設計；寫回給對方沒有獨立作用。",
      "answerHandling": "不稱讚或重複其製造能力，直接列出要求。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "供應商自稱可製造多類零售商品。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它解釋為何可向同一公司查詢多款紀念品。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "這是對方已知的自我介紹，不能替代具體產品和設計；寫回給對方沒有獨立作用。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不稱讚或重複其製造能力，直接列出要求。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-ultimatum-information-manufacture-a-wide-range-of-high-quality-products",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 1,
      "sourceUnitOrder": 2,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-ultimatum-information-at-highly-competitive-prices",
      "sourceId": "ultimatum-information",
      "printedPage": 4,
      "readerPage": 4,
      "sectionSelector": "#page-4 .bubble-email",
      "scopeSelector": "#page-4 .ultimatum-window",
      "targetSelector": null,
      "heading": "at highly competitive prices",
      "exactPhrase": "“at highly competitive prices”",
      "normalizedPhrase": "at highly competitive prices",
      "translation": "「價格極具競爭力。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-ultimatum-information-at-highly-competitive-prices",
      "tasks": [
        "A"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／供應商宣傳語",
      "decision": "不寫入答案",
      "explanation": "Ultimatum 宣稱其售價有競爭力。",
      "usefulness": "它是供應商的推廣說法，不是 North Star Artists 的訂單要求。",
      "rationale": "Task 8 要求索取實際 quotation；照抄「價格很便宜」既未經報價證實，亦不新增所需內容。",
      "answerHandling": "完全省略，改為禮貌要求正式報價。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Ultimatum 宣稱其售價有競爭力。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是供應商的推廣說法，不是 North Star Artists 的訂單要求。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 8 要求索取實際 quotation；照抄「價格很便宜」既未經報價證實，亦不新增所需內容。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略，改為禮貌要求正式報價。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-ultimatum-information-at-highly-competitive-prices",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 1,
      "sourceUnitOrder": 3,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-ultimatum-information-write-an-email-to-ms-daniella-wong",
      "sourceId": "ultimatum-information",
      "printedPage": 4,
      "readerPage": 4,
      "sectionSelector": "#page-4 .bubble-email",
      "scopeSelector": "#page-4 .ultimatum-window",
      "targetSelector": null,
      "heading": "write an email to Ms. Daniella Wong",
      "exactPhrase": "“please write an email to Ms. Daniella Wong”",
      "normalizedPhrase": "please write an email to ms daniella wong",
      "translation": "「請以電郵聯絡 Ms Daniella Wong。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-ultimatum-information-write-an-email-to-ms-daniella-wong",
      "tasks": [
        "A"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 8 收件人",
      "decision": "只控制語氣／格式",
      "explanation": "Task 8 的指定收件人是 Ms Daniella Wong。",
      "usefulness": "它控制稱呼和商業電郵方向。",
      "rationale": "姓名屬格式資料，不應在正文重複成內容點。",
      "answerHandling": "以 *Dear Ms Wong* 開首，並使用有禮的首次查詢語氣。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Task 8 的指定收件人是 Ms Daniella Wong。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它控制稱呼和商業電郵方向。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "姓名屬格式資料，不應在正文重複成內容點。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "以 *Dear Ms Wong* 開首，並使用有禮的首次查詢語氣。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-ultimatum-information-write-an-email-to-ms-daniella-wong",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 1,
      "sourceUnitOrder": 4,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-ultimatum-information-at-products-department",
      "sourceId": "ultimatum-information",
      "printedPage": 4,
      "readerPage": 4,
      "sectionSelector": "#page-4 .bubble-email",
      "scopeSelector": "#page-4 .ultimatum-window",
      "targetSelector": null,
      "heading": "at the Products Department",
      "exactPhrase": "“at the Products Department”",
      "normalizedPhrase": "at the products department",
      "translation": "「她任職產品部。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-ultimatum-information-at-products-department",
      "tasks": [
        "A"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／收件人職能",
      "decision": "只控制語氣／格式",
      "explanation": "Ms Wong 是負責產品查詢的部門聯絡人。",
      "usefulness": "它確認電郵內容應集中在製造規格和報價。",
      "rationale": "收件人知道自己的部門；正文不需介紹她的職位。",
      "answerHandling": "不寫 *You are in the Products Department*；直接提出 product-manufacturing enquiry。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Ms Wong 是負責產品查詢的部門聯絡人。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它確認電郵內容應集中在製造規格和報價。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "收件人知道自己的部門；正文不需介紹她的職位。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫 *You are in the Products Department*；直接提出 product-manufacturing enquiry。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-ultimatum-information-at-products-department",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 1,
      "sourceUnitOrder": 5,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-ultimatum-information-stating-which-specific-products",
      "sourceId": "ultimatum-information",
      "printedPage": 4,
      "readerPage": 4,
      "sectionSelector": "#page-4 .bubble-email",
      "scopeSelector": "#page-4 .ultimatum-window",
      "targetSelector": null,
      "heading": "stating which specific products…",
      "exactPhrase": "“stating which specific products you would be interested in having us make”",
      "normalizedPhrase": "stating which specific products you would be interested in having us make",
      "translation": "「列明希望本公司製作的具體產品。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-ultimatum-information-stating-which-specific-products",
      "tasks": [
        "A"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 8 規格要求",
      "decision": "只控制語氣／格式",
      "explanation": "電郵不能只說想訂 souvenirs，必須逐款列明產品。",
      "usefulness": "它要求把產品選擇結果寫成清楚、可報價的清單。",
      "rationale": "這句仍沒有給出產品名稱；直接內容由 MyFace 和最後批准提供。",
      "answerHandling": "以清楚段落或項目列出五類產品及各自設計。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "電郵不能只說想訂 souvenirs，必須逐款列明產品。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它要求把產品選擇結果寫成清楚、可報價的清單。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "這句仍沒有給出產品名稱；直接內容由 MyFace 和最後批准提供。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "以清楚段落或項目列出五類產品及各自設計。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-ultimatum-information-stating-which-specific-products",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 1,
      "sourceUnitOrder": 6,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-ultimatum-information-explain-what-event-or-events",
      "sourceId": "ultimatum-information",
      "printedPage": 4,
      "readerPage": 4,
      "sectionSelector": "#page-4 .bubble-email",
      "scopeSelector": "#page-4 .ultimatum-window",
      "targetSelector": null,
      "heading": "explain what event or events…",
      "exactPhrase": "“explain what event or events you intend to use your products for”",
      "normalizedPhrase": "explain what event or events you intend to use your products for",
      "translation": "「說明產品會用於甚麼活動。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-ultimatum-information-explain-what-event-or-events",
      "tasks": [
        "A"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 8 用途欄目",
      "decision": "只控制語氣／格式",
      "explanation": "供應商要求知道商品用途。",
      "usefulness": "它使 “Bubblegum’s Asian tour” 成為電郵中的必要背景，而非多餘介紹。",
      "rationale": "指示本身只規定答案須交代哪類資料，沒有提供活動名稱；真正寫入的是 conference call 所擁有的 Asian Tour 事實。",
      "answerHandling": "可寫 *We would like to order merchandise for Bubblegum’s forthcoming Asian tour.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "供應商要求知道商品用途。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它使 “Bubblegum’s Asian tour” 成為電郵中的必要背景，而非多餘介紹。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "指示本身只規定答案須交代哪類資料，沒有提供活動名稱；真正寫入的是 conference call 所擁有的 Asian Tour 事實。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可寫 *We would like to order merchandise for Bubblegum’s forthcoming Asian tour.*"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-ultimatum-information-explain-what-event-or-events",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 1,
      "sourceUnitOrder": 7,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-ultimatum-information-advise-you-on-other-possible-products",
      "sourceId": "ultimatum-information",
      "printedPage": 4,
      "readerPage": 4,
      "sectionSelector": "#page-4 .bubble-email",
      "scopeSelector": "#page-4 .ultimatum-window",
      "targetSelector": null,
      "heading": "advise you on other possible products",
      "exactPhrase": "“To help us advise you on other possible products you may be interested in”",
      "normalizedPhrase": "to help us advise you on other possible products you may be interested in",
      "translation": "「讓我們可建議其他你可能感興趣的產品。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-ultimatum-information-advise-you-on-other-possible-products",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／索取用途的理由",
      "decision": "不寫入答案",
      "explanation": "Ultimatum 解釋為何想知道活動用途。",
      "usefulness": "它支持提供 Asian Tour 背景，但沒有要求 Starsky 主動索取額外產品建議。",
      "rationale": "Task 8 已有明確選定商品；寫入「請再建議其他產品」可能擴大訂單範圍，亦不是官方必要內容。",
      "answerHandling": "只交代巡演用途，不另加未獲指示的產品諮詢。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Ultimatum 解釋為何想知道活動用途。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它支持提供 Asian Tour 背景，但沒有要求 Starsky 主動索取額外產品建議。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 8 已有明確選定商品；寫入「請再建議其他產品」可能擴大訂單範圍，亦不是官方必要內容。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "只交代巡演用途，不另加未獲指示的產品諮詢。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-ultimatum-information-advise-you-on-other-possible-products",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 1,
      "sourceUnitOrder": 8,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-ultimatum-information-state-amount-you-would-like-produced",
      "sourceId": "ultimatum-information",
      "printedPage": 4,
      "readerPage": 4,
      "sectionSelector": "#page-4 .bubble-email",
      "scopeSelector": "#page-4 .ultimatum-window",
      "targetSelector": null,
      "heading": "state the amount you would like produced",
      "exactPhrase": "“state the amount you would like produced”",
      "normalizedPhrase": "state the amount you would like produced",
      "translation": "「列明希望生產的數量。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-ultimatum-information-state-amount-you-would-like-produced",
      "tasks": [
        "A"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 8 數量欄目",
      "decision": "只控制語氣／格式",
      "explanation": "每款產品的所需數量必須在電郵中清楚表達。",
      "usefulness": "它把 conference call 的 “at least 20,000 of each item” 變成可報價的訂單條件。",
      "rationale": "此句只使數量成為必填欄目，沒有提供數字；真正寫入的是 Malcolm 在 conference call 指定的最低逐項數量。",
      "answerHandling": "寫 *We will require at least 20,000 of each item.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "每款產品的所需數量必須在電郵中清楚表達。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它把 conference call 的 “at least 20,000 of each item” 變成可報價的訂單條件。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "此句只使數量成為必填欄目，沒有提供數字；真正寫入的是 Malcolm 在 conference call 指定的最低逐項數量。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *We will require at least 20,000 of each item.*"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-ultimatum-information-state-amount-you-would-like-produced",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 1,
      "sourceUnitOrder": 9,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-ultimatum-information-basic-design-features",
      "sourceId": "ultimatum-information",
      "printedPage": 4,
      "readerPage": 4,
      "sectionSelector": "#page-4 .bubble-email",
      "scopeSelector": "#page-4 .ultimatum-window",
      "targetSelector": null,
      "heading": "the basic design features",
      "exactPhrase": "“state … the basic design features”",
      "normalizedPhrase": "state the basic design features",
      "translation": "「列明基本設計特色。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-ultimatum-information-basic-design-features",
      "tasks": [
        "A"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 8 設計欄目",
      "decision": "只控制語氣／格式",
      "explanation": "產品名稱之外，還要交代顏色、動物種類、logo 位置和材質等規格。",
      "usefulness": "它要求把 MyFace 留言轉化成供生產和估價使用的準確細節。",
      "rationale": "此句只定義需要哪類資料，沒有自行提供任何設計。",
      "answerHandling": "每款商品緊接其規格，避免把所有設計混在一段而失去所屬產品。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "產品名稱之外，還要交代顏色、動物種類、logo 位置和材質等規格。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它要求把 MyFace 留言轉化成供生產和估價使用的準確細節。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "此句只定義需要哪類資料，沒有自行提供任何設計。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "每款商品緊接其規格，避免把所有設計混在一段而失去所屬產品。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-ultimatum-information-basic-design-features",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 1,
      "sourceUnitOrder": 10,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-ultimatum-information-shape-material-placement",
      "sourceId": "ultimatum-information",
      "printedPage": 4,
      "readerPage": 4,
      "sectionSelector": "#page-4 .bubble-email",
      "scopeSelector": "#page-4 .ultimatum-window",
      "targetSelector": null,
      "heading": "shape, material, placement…",
      "exactPhrase": "“e.g. shape, material, placement of printed text and/or pictures on the product”",
      "normalizedPhrase": "e g shape material placement of printed text and or pictures on the product",
      "translation": "「例如形狀、材質，以及文字或圖案在產品上的位置。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-ultimatum-information-shape-material-placement",
      "tasks": [
        "A"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／設計資料例子",
      "decision": "只作指路",
      "explanation": "供應商示範甚麼算是 basic design features。",
      "usefulness": "它引導考生辨認 keychain 的 metal、soft-toy logo on the belly、flag 上的 band name 等資料。",
      "rationale": "這些是資料類別例子，不代表每款產品都必須交代 shape、material 和 placement 三項。",
      "answerHandling": "只填入來源確實提供的設計，不自行發明尺寸、形狀或圖案位置。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "供應商示範甚麼算是 basic design features。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它引導考生辨認 keychain 的 metal、soft-toy logo on the belly、flag 上的 band name 等資料。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "這些是資料類別例子，不代表每款產品都必須交代 shape、material 和 placement 三項。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "只填入來源確實提供的設計，不自行發明尺寸、形狀或圖案位置。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-ultimatum-information-shape-material-placement",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 1,
      "sourceUnitOrder": 11,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-ultimatum-information-accurate-initial-estimation-of-time-and-costs",
      "sourceId": "ultimatum-information",
      "printedPage": 4,
      "readerPage": 4,
      "sectionSelector": "#page-4 .bubble-email",
      "scopeSelector": "#page-4 .ultimatum-window",
      "targetSelector": null,
      "heading": "accurate initial estimation of the time and costs",
      "exactPhrase": "“To ensure a more accurate initial estimation of the time and costs for manufacture”",
      "normalizedPhrase": "to ensure a more accurate initial estimation of the time and costs for manufacture",
      "translation": "「以便較準確地初步估算製造時間和成本。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-ultimatum-information-accurate-initial-estimation-of-time-and-costs",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／規格要求的理由",
      "decision": "不寫入答案",
      "explanation": "數量和設計越清楚，供應商越能準確估算時間和費用。",
      "usefulness": "它說明資料完整的重要性，也支持索取 quotation。",
      "rationale": "這是供應商已知的內部估價理由；Task 8 不要求向對方解釋其自身流程。",
      "answerHandling": "不照抄理由；以完整規格和交貨期限讓對方直接報價。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "數量和設計越清楚，供應商越能準確估算時間和費用。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它說明資料完整的重要性，也支持索取 quotation。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "這是供應商已知的內部估價理由；Task 8 不要求向對方解釋其自身流程。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不照抄理由；以完整規格和交貨期限讓對方直接報價。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-ultimatum-information-accurate-initial-estimation-of-time-and-costs",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 1,
      "sourceUnitOrder": 12,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-bubblegum-myface-page-identity",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": "#page-5 .myface-window > header",
      "heading": "Visual element: Bubblegum MyFace page identity",
      "exactPhrase": "The page is presented as Bubblegum’s MyFace account, with a Bubblegum profile name and a post asking fans for souvenir ideas.",
      "normalizedPhrase": "the page is presented as bubblegum s myface account with a bubblegum profile name and a post asking fans for souvenir ideas",
      "translation": "頁面顯示為 Bubblegum 的 MyFace 帳戶，並由樂隊發帖徵集歌迷對紀念品的意見。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-bubblegum-myface-bubblegum-myface-page-identity",
      "tasks": [
        "A"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／歌迷意見來源",
      "decision": "只作指路",
      "explanation": "以下提議、投票和留言來自 Bubblegum 的歌迷互動頁面。",
      "usefulness": "它確立資料來源和每列建議的擁有者，但不令所有提議自動成為訂單。",
      "rationale": "頁面身分只引導考生按「受歡迎程度＋留言細節＋最後批准」三步選擇；它沒有獨立產品規格。",
      "answerHandling": "不向 Ultimatum 解釋 MyFace 介面；只寫最後選定的產品和設計。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "以下提議、投票和留言來自 Bubblegum 的歌迷互動頁面。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它確立資料來源和每列建議的擁有者，但不令所有提議自動成為訂單。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "頁面身分只引導考生按「受歡迎程度＋留言細節＋最後批准」三步選擇；它沒有獨立產品規格。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不向 Ultimatum 解釋 MyFace 介面；只寫最後選定的產品和設計。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-bubblegum-myface-page-identity",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 0,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-8-days-ago",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "8 days ago",
      "exactPhrase": "“8 days ago”",
      "normalizedPhrase": "8 days ago",
      "translation": "「八日前。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-8-days-ago",
      "tasks": [
        "A"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／相對時間標籤",
      "decision": "不寫入答案",
      "explanation": "MyFace 介面顯示帖子在查看頁面前八天發布。",
      "usefulness": "它只屬社交平台時間標籤，且頁面沒有提供足以把它換算成訂貨期限的絕對日期。",
      "rationale": "Task 8 的有效期限是 conference call 中的五月初；使用相對時間會製造不必要歧義。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "MyFace 介面顯示帖子在查看頁面前八天發布。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它只屬社交平台時間標籤，且頁面沒有提供足以把它換算成訂貨期限的絕對日期。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 8 的有效期限是 conference call 中的五月初；使用相對時間會製造不必要歧義。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-8-days-ago",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 1,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-we-re-coming-to-hong-kong-and-asia-next-month",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "We’re coming to Hong Kong and Asia next month",
      "exactPhrase": "“We’re coming to Hong Kong and Asia next month”",
      "normalizedPhrase": "we re coming to hong kong and asia next month",
      "translation": "「我們下月會到香港及亞洲其他地方。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-we-re-coming-to-hong-kong-and-asia-next-month",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／巡演背景",
      "decision": "只用來判斷證據狀態",
      "explanation": "歌迷徵集帖與即將舉行的亞洲行程有關。",
      "usefulness": "它支持紀念品用於 Asian Tour 的理解，但 “next month” 仍受帖文日期限制。",
      "rationale": "conference call 直接確認 Asian Tour，權限和時間條件更清楚；不應以社交帖的相對時間作正式訂單期限。",
      "answerHandling": "電郵只寫 *for Bubblegum’s Asian tour*，不寫 *next month*。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "歌迷徵集帖與即將舉行的亞洲行程有關。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它支持紀念品用於 Asian Tour 的理解，但 “next month” 仍受帖文日期限制。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "conference call 直接確認 Asian Tour，權限和時間條件更清楚；不應以社交帖的相對時間作正式訂單期限。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "電郵只寫 *for Bubblegum’s Asian tour*，不寫 *next month*。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-we-re-coming-to-hong-kong-and-asia-next-month",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 2,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-what-kind-of-goodies-and-souvenirs-you-d-like",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "what kind of goodies and souvenirs you’d like",
      "exactPhrase": "“we’d love to know what kind of goodies and souvenirs you’d like”",
      "normalizedPhrase": "we d love to know what kind of goodies and souvenirs you d like",
      "translation": "「我們想知道歌迷喜歡哪些精品和紀念品。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-what-kind-of-goodies-and-souvenirs-you-d-like",
      "tasks": [
        "A"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／意見徵集目的",
      "decision": "只用來判斷證據狀態",
      "explanation": "Bubblegum 主動請歌迷提出產品意見。",
      "usefulness": "它證明下方內容是偏好資料和提議，不是已確定的生產訂單。",
      "rationale": "最終產品仍須經投票、留言和 Malcolm 決定；把徵集語寫入供應商電郵沒有用。",
      "answerHandling": "不複述徵集活動，只使用已通過選擇和批准的結果。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Bubblegum 主動請歌迷提出產品意見。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它證明下方內容是偏好資料和提議，不是已確定的生產訂單。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "最終產品仍須經投票、留言和 Malcolm 決定；把徵集語寫入供應商電郵沒有用。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不複述徵集活動，只使用已通過選擇和批准的結果。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-what-kind-of-goodies-and-souvenirs-you-d-like",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 3,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-myface-interaction-legend",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": "#page-5 .myface-help",
      "heading": "Visual element: MyFace interaction legend",
      "exactPhrase": "The legend assigns separate icons to suggesting an item, casting a positive or negative vote, and leaving comments.",
      "normalizedPhrase": "the legend assigns separate icons to suggesting an item casting a positive or negative vote and leaving comments",
      "translation": "圖例用不同圖示分別表示提出產品、投正／反對票和留言。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-bubblegum-myface-myface-interaction-legend",
      "tasks": [
        "A"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／視覺讀法",
      "decision": "只作指路",
      "explanation": "每個產品列的兩個數字分別屬正面和負面投票，留言則另有文字區。",
      "usefulness": "它防止把 234／3 等數字當成數量、價格或同一方向的票數。",
      "rationale": "圖例只控制數據解讀，不是訂單內容。",
      "answerHandling": "不描述圖示；用正確票向判斷哪些產品受歡迎。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "每個產品列的兩個數字分別屬正面和負面投票，留言則另有文字區。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它防止把 234／3 等數字當成數量、價格或同一方向的票數。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "圖例只控制數據解讀，不是訂單內容。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不描述圖示；用正確票向判斷哪些產品受歡迎。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-myface-interaction-legend",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 4,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-a-selection-of-bubblegum-clothes",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "a selection of Bubblegum clothes",
      "exactPhrase": "“Cool! Let’s have a selection of Bubblegum clothes.”",
      "normalizedPhrase": "cool let s have a selection of bubblegum clothes",
      "translation": "「好啊！推出一系列 Bubblegum 服裝吧。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-a-selection-of-bubblegum-clothes",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／產品提議",
      "decision": "只用來判斷證據狀態",
      "explanation": "Annie Chan 提議製作 Bubblegum 服裝。",
      "usefulness": "它建立「服裝」這個歌迷需求分支；conference call 其後把廣泛服裝選項收窄為 T-shirts。",
      "rationale": "原句只是歌迷提議，不能直接授權生產整個 clothes selection；最後決定只保留 T-shirts。",
      "answerHandling": "不寫廣泛服裝系列；依 Malcolm 的最後決定寫 Bubblegum T-shirts。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Annie Chan 提議製作 Bubblegum 服裝。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它建立「服裝」這個歌迷需求分支；conference call 其後把廣泛服裝選項收窄為 T-shirts。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "原句只是歌迷提議，不能直接授權生產整個 clothes selection；最後決定只保留 T-shirts。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫廣泛服裝系列；依 Malcolm 的最後決定寫 Bubblegum T-shirts。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": true,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-a-selection-of-bubblegum-clothes",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 5,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-clothes-vote-counts-234-and-3",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": "#page-5 .myface-ideas .myface-idea:nth-child(1) > small",
      "heading": "Visual element: clothes vote counts 234 and 3",
      "exactPhrase": "The clothes row shows 234 positive votes and 3 negative votes.",
      "normalizedPhrase": "the clothes row shows 234 positive votes and 3 negative votes",
      "translation": "服裝提議獲 234 票支持、3 票反對。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-bubblegum-myface-clothes-vote-counts-234-and-3",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／受歡迎程度證據",
      "decision": "只用來判斷證據狀態",
      "explanation": "歌迷明顯較多支持服裝，而非反對。",
      "usefulness": "它滿足 Malcolm 所定的「選擇受歡迎項目」準則，支持保留服裝分支。",
      "rationale": "票數決定選擇狀態，卻不是供應商需要的生產數量；正式數量是每款至少 20,000 件。",
      "answerHandling": "不寫 234／3；把通過選擇並最後批准的 T-shirts 寫入訂單。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "歌迷明顯較多支持服裝，而非反對。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它滿足 Malcolm 所定的「選擇受歡迎項目」準則，支持保留服裝分支。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "票數決定選擇狀態，卻不是供應商需要的生產數量；正式數量是每款至少 20,000 件。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫 234／3；把通過選擇並最後批准的 T-shirts 寫入訂單。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-clothes-vote-counts-234-and-3",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 6,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-some-lipstick-for-all-us-girl-fans",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "some lipstick for all us girl fans",
      "exactPhrase": "“How about some lipstick for all us girl fans?”",
      "normalizedPhrase": "how about some lipstick for all us girl fans",
      "translation": "「為女歌迷推出唇膏如何？」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-some-lipstick-for-all-us-girl-fans",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／產品提議",
      "decision": "不寫入答案",
      "explanation": "Zombiegirlz 提議 Bubblegum 唇膏。",
      "usefulness": "它提供一個要按投票和留言篩選的候選產品。",
      "rationale": "唇膏只有 5 票支持、677 票反對，留言亦明確反感；它不符合「受歌迷歡迎」的選擇準則。",
      "answerHandling": "不向 Ultimatum 訂購唇膏，也不必在電郵解釋被否決產品。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Zombiegirlz 提議 Bubblegum 唇膏。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它提供一個要按投票和留言篩選的候選產品。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "唇膏只有 5 票支持、677 票反對，留言亦明確反感；它不符合「受歌迷歡迎」的選擇準則。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不向 Ultimatum 訂購唇膏，也不必在電郵解釋被否決產品。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-some-lipstick-for-all-us-girl-fans",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 7,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-lipstick-vote-counts-5-and-677",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": "#page-5 .myface-ideas .myface-idea:nth-child(2) > small",
      "heading": "Visual element: lipstick vote counts 5 and 677",
      "exactPhrase": "The lipstick row shows 5 positive votes and 677 negative votes.",
      "normalizedPhrase": "the lipstick row shows 5 positive votes and 677 negative votes",
      "translation": "唇膏提議只有 5 票支持，卻有 677 票反對。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-bubblegum-myface-lipstick-vote-counts-5-and-677",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／負面選擇證據",
      "decision": "只用來判斷證據狀態",
      "explanation": "唇膏明顯不受歌迷歡迎。",
      "usefulness": "它客觀地把 lipstick 從 Task 8 產品清單排除，並與後面兩則負面留言互相印證。",
      "rationale": "票數只用於篩選，不屬訂單內容；寫入會浪費篇幅並令供應商誤以為仍在考慮唇膏。",
      "answerHandling": "不寫票數，也不寫 lipstick。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "唇膏明顯不受歌迷歡迎。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它客觀地把 lipstick 從 Task 8 產品清單排除，並與後面兩則負面留言互相印證。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "票數只用於篩選，不屬訂單內容；寫入會浪費篇幅並令供應商誤以為仍在考慮唇膏。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫票數，也不寫 lipstick。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-lipstick-vote-counts-5-and-677",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 8,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-bubblegum-soft-toy-animals",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "Bubblegum soft toy animals",
      "exactPhrase": "“Love to have Bubblegum soft toy animals. So cute!!!”",
      "normalizedPhrase": "love to have bubblegum soft toy animals so cute",
      "translation": "「很想要 Bubblegum 動物軟玩具，十分可愛！」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-bubblegum-soft-toy-animals",
      "tasks": [
        "A"
      ],
      "type": 1,
      "evidenceType": "Task A usable content",
      "typeLabel": "1 Task 1／產品類別",
      "decision": "合併寫入",
      "explanation": "Bubblegirl46 提議製作 Bubblegum 動物軟玩具。",
      "usefulness": "它建立產品類別；後面留言補充 teddy bears、pandas、logo 和 belly placement。",
      "rationale": "單寫 *soft toy animals* 仍缺少官方核對所需的種類和設計；必須與留言鏈合併。",
      "answerHandling": "可寫 *soft toys, including teddy bears and pandas, with the Bubblegum logo on their bellies.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Bubblegirl46 提議製作 Bubblegum 動物軟玩具。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它建立產品類別；後面留言補充 teddy bears、pandas、logo 和 belly placement。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "單寫 *soft toy animals* 仍缺少官方核對所需的種類和設計；必須與留言鏈合併。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可寫 *soft toys, including teddy bears and pandas, with the Bubblegum logo on their bellies.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-bubblegum-soft-toy-animals",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 9,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-soft-toy-vote-counts-430-and-2",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": "#page-5 .myface-ideas .myface-idea:nth-child(3) > small",
      "heading": "Visual element: soft-toy vote counts 430 and 2",
      "exactPhrase": "The soft-toy row shows 430 positive votes and 2 negative votes.",
      "normalizedPhrase": "the soft toy row shows 430 positive votes and 2 negative votes",
      "translation": "軟玩具提議獲 430 票支持、2 票反對。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-bubblegum-myface-soft-toy-vote-counts-430-and-2",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／受歡迎程度證據",
      "decision": "只用來判斷證據狀態",
      "explanation": "軟玩具得到壓倒性正面支持。",
      "usefulness": "它證明 soft toys 符合 Malcolm 的受歡迎產品準則。",
      "rationale": "430／2 是選擇證據，不是訂購數量；將它寫入供應商電郵會把兩種數字混淆。",
      "answerHandling": "不寫投票數，只保留經留言完善的軟玩具訂單。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "軟玩具得到壓倒性正面支持。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它證明 soft toys 符合 Malcolm 的受歡迎產品準則。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "430／2 是選擇證據，不是訂購數量；將它寫入供應商電郵會把兩種數字混淆。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫投票數，只保留經留言完善的軟玩具訂單。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-soft-toy-vote-counts-430-and-2",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 10,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-let-s-have-bubblegum-tattoos",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "let’s have Bubblegum tattoos",
      "exactPhrase": "“I love cool temporary tattoos — let’s have Bubblegum tattoos.”",
      "normalizedPhrase": "i love cool temporary tattoos let s have bubblegum tattoos",
      "translation": "「我喜歡型格的臨時紋身貼——推出 Bubblegum 紋身貼吧。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-let-s-have-bubblegum-tattoos",
      "tasks": [
        "A"
      ],
      "type": 1,
      "evidenceType": "Task A usable content",
      "typeLabel": "1 Task 1／產品提議",
      "decision": "合併寫入",
      "explanation": "SinnyLooper 提議 Bubblegum temporary tattoos。",
      "usefulness": "它提供產品名稱和歌迷需求；conference call 其後處理安全疑慮並批准向 Ultimatum 採購。",
      "rationale": "單靠歌迷提議不能越過 Malcolm 最初的安全反對；須與 Ultimatum 安全保證及最後批准合併。",
      "answerHandling": "最終電郵可列 *Bubblegum temporary tattoos*，但不重述內部安全爭論。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "SinnyLooper 提議 Bubblegum temporary tattoos。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它提供產品名稱和歌迷需求；conference call 其後處理安全疑慮並批准向 Ultimatum 採購。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "單靠歌迷提議不能越過 Malcolm 最初的安全反對；須與 Ultimatum 安全保證及最後批准合併。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "最終電郵可列 *Bubblegum temporary tattoos*，但不重述內部安全爭論。"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-let-s-have-bubblegum-tattoos",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 11,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-we-can-print-them-on-our-arms",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "We can print them on our arms.",
      "exactPhrase": "“We can print them on our arms.”",
      "normalizedPhrase": "we can print them on our arms",
      "translation": "「可以把紋身貼印在手臂上。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-we-can-print-them-on-our-arms",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／產品使用描述",
      "decision": "不寫入答案",
      "explanation": "臨時紋身貼可貼在手臂上。",
      "usefulness": "它幫助辨認產品，但沒有提供印刷圖案、材質或訂單規格。",
      "rationale": "Task 8 只需訂購 Bubblegum temporary tattoos；「貼在手臂」是消費者用途，不是供應商必須執行的設計要求。",
      "answerHandling": "省略，避免把使用方式誤寫成生產規格。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "臨時紋身貼可貼在手臂上。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它幫助辨認產品，但沒有提供印刷圖案、材質或訂單規格。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 8 只需訂購 Bubblegum temporary tattoos；「貼在手臂」是消費者用途，不是供應商必須執行的設計要求。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "省略，避免把使用方式誤寫成生產規格。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-we-can-print-them-on-our-arms",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 12,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-tattoo-vote-counts-899-and-6",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": "#page-5 .myface-ideas .myface-idea:nth-child(4) > small",
      "heading": "Visual element: tattoo vote counts 899 and 6",
      "exactPhrase": "The temporary-tattoo row shows 899 positive votes and 6 negative votes.",
      "normalizedPhrase": "the temporary tattoo row shows 899 positive votes and 6 negative votes",
      "translation": "臨時紋身貼提議獲 899 票支持、6 票反對。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-bubblegum-myface-tattoo-vote-counts-899-and-6",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／受歡迎程度證據",
      "decision": "只用來判斷證據狀態",
      "explanation": "temporary tattoos 是頁面上極受支持的產品之一。",
      "usefulness": "它滿足「受歌迷歡迎」準則，但仍需 conference call 解決安全和供應商問題。",
      "rationale": "投票不能自行推翻 Malcolm 的安全疑慮，也不是訂單數量；它只支持產品選擇。",
      "answerHandling": "不寫 899／6；在正式批准成立後才把 tattoos 寫入訂單。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "temporary tattoos 是頁面上極受支持的產品之一。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它滿足「受歌迷歡迎」準則，但仍需 conference call 解決安全和供應商問題。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "投票不能自行推翻 Malcolm 的安全疑慮，也不是訂單數量；它只支持產品選擇。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫 899／6；在正式批准成立後才把 tattoos 寫入訂單。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-tattoo-vote-counts-899-and-6",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 13,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-bubblegum-crisps-anyone",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "Bubblegum crisps anyone?",
      "exactPhrase": "“Bubblegum crisps anyone?”",
      "normalizedPhrase": "bubblegum crisps anyone",
      "translation": "「Bubblegum 薯片如何？」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-bubblegum-crisps-anyone",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／產品提議",
      "decision": "不寫入答案",
      "explanation": "Rita Sanchez 提議 Bubblegum 品牌薯片。",
      "usefulness": "它是一個須按受歡迎程度篩選的候選項目。",
      "rationale": "薯片只有 1 票支持、145 票反對，亦沒有後續批准；它明顯不符合選擇準則。",
      "answerHandling": "完全不列入 Ultimatum 電郵。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Rita Sanchez 提議 Bubblegum 品牌薯片。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是一個須按受歡迎程度篩選的候選項目。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "薯片只有 1 票支持、145 票反對，亦沒有後續批准；它明顯不符合選擇準則。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全不列入 Ultimatum 電郵。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-bubblegum-crisps-anyone",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 14,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-crisps-vote-counts-1-and-145",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": "#page-5 .myface-ideas .myface-idea:nth-child(5) > small",
      "heading": "Visual element: crisps vote counts 1 and 145",
      "exactPhrase": "The crisps row shows 1 positive vote and 145 negative votes.",
      "normalizedPhrase": "the crisps row shows 1 positive vote and 145 negative votes",
      "translation": "薯片提議只有 1 票支持、145 票反對。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-bubblegum-myface-crisps-vote-counts-1-and-145",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／負面選擇證據",
      "decision": "只用來判斷證據狀態",
      "explanation": "絕大多數投票不支持 Bubblegum crisps。",
      "usefulness": "它為排除 crisps 提供可見的量化理由。",
      "rationale": "票數只控制是否選用，沒有必要向供應商交代失敗提議。",
      "answerHandling": "不寫票數，也不訂購 crisps。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "絕大多數投票不支持 Bubblegum crisps。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它為排除 crisps 提供可見的量化理由。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "票數只控制是否選用，沒有必要向供應商交代失敗提議。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫票數，也不訂購 crisps。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-crisps-vote-counts-1-and-145",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 15,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-bubblegum-key-chains",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "Bubblegum key chains",
      "exactPhrase": "“I want to have Bubblegum key chains.”",
      "normalizedPhrase": "i want to have bubblegum key chains",
      "translation": "「我想要 Bubblegum 鎖匙扣。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-bubblegum-key-chains",
      "tasks": [
        "A"
      ],
      "type": 1,
      "evidenceType": "Task A usable content",
      "typeLabel": "1 Task 1／產品類別",
      "decision": "合併寫入",
      "explanation": "Pony 提議 Bubblegum keychains。",
      "usefulness": "它建立產品類別；留言和投票其後確認需求並補充金屬而非塑膠的規格。",
      "rationale": "單寫 keychains 會漏掉材質限制及 Bubblegum 品牌身分；完整訂單要保留整條設計鏈。",
      "answerHandling": "可寫 *metal Bubblegum keychains, not plastic ones*；如提 logo，須保持為 Bubblegum branding，不自行發明位置。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Pony 提議 Bubblegum keychains。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它建立產品類別；留言和投票其後確認需求並補充金屬而非塑膠的規格。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "單寫 keychains 會漏掉材質限制及 Bubblegum 品牌身分；完整訂單要保留整條設計鏈。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可寫 *metal Bubblegum keychains, not plastic ones*；如提 logo，須保持為 Bubblegum branding，不自行發明位置。"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-bubblegum-key-chains",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 16,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-keychain-vote-counts-567-and-6",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": "#page-5 .myface-ideas .myface-idea:nth-child(6) > small",
      "heading": "Visual element: keychain vote counts 567 and 6",
      "exactPhrase": "The keychain row shows 567 positive votes and 6 negative votes.",
      "normalizedPhrase": "the keychain row shows 567 positive votes and 6 negative votes",
      "translation": "鎖匙扣提議獲 567 票支持、6 票反對。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-bubblegum-myface-keychain-vote-counts-567-and-6",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／受歡迎程度證據",
      "decision": "只用來判斷證據狀態",
      "explanation": "keychains 明顯受歌迷歡迎。",
      "usefulness": "它令該產品通過 Malcolm 的 popularity criterion。",
      "rationale": "567／6 是粉絲投票，不是訂購量或產品尺寸；答案只需最後產品和規格。",
      "answerHandling": "不寫投票，保留 metal Bubblegum keychains 的訂單意思。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "keychains 明顯受歌迷歡迎。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它令該產品通過 Malcolm 的 popularity criterion。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "567／6 是粉絲投票，不是訂購量或產品尺寸；答案只需最後產品和規格。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫投票，保留 metal Bubblegum keychains 的訂單意思。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-keychain-vote-counts-567-and-6",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 17,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-clothes-are-cool",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "Clothes are cool.",
      "exactPhrase": "“Clothes are cool.”",
      "normalizedPhrase": "clothes are cool",
      "translation": "「服裝很不錯。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-clothes-are-cool",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／正面偏好",
      "decision": "只用來判斷證據狀態",
      "explanation": "Harry Sun 支持服裝產品。",
      "usefulness": "它與服裝票數一致，並引出他對顏色的具體要求。",
      "rationale": "「很不錯」是個人評價，沒有獨立生產規格；真正需要寫的是 different colours。",
      "answerHandling": "不寫歌迷評價，保留下一句的顏色要求。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Harry Sun 支持服裝產品。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它與服裝票數一致，並引出他對顏色的具體要求。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "「很不錯」是個人評價，沒有獨立生產規格；真正需要寫的是 different colours。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫歌迷評價，保留下一句的顏色要求。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-clothes-are-cool",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 18,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-in-different-colours",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "in different colours",
      "exactPhrase": "“But in different colours, right?”",
      "normalizedPhrase": "but in different colours right",
      "translation": "「但要有不同顏色，對嗎？」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-in-different-colours",
      "tasks": [
        "A"
      ],
      "type": 1,
      "evidenceType": "Task A usable content",
      "typeLabel": "1 Task 1／T-shirt 顏色規格",
      "decision": "合併寫入",
      "explanation": "歌迷要求服裝提供多種顏色。",
      "usefulness": "conference call 最後只批准 T-shirts，因此這項留言成為 T-shirts 的設計規格。",
      "rationale": "顏色要求不能單獨存在，須與最後批准的 Bubblegum T-shirts 合併，才知道它修飾哪一種產品。",
      "answerHandling": "寫 *Bubblegum T-shirts in a range of different colours.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "歌迷要求服裝提供多種顏色。"
        },
        {
          "label": "這句有甚麼用",
          "text": "conference call 最後只批准 T-shirts，因此這項留言成為 T-shirts 的設計規格。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "顏色要求不能單獨存在，須與最後批准的 Bubblegum T-shirts 合併，才知道它修飾哪一種產品。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *Bubblegum T-shirts in a range of different colours.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-in-different-colours",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 19,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-why-are-they-always-white",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "Why are they always white!",
      "exactPhrase": "“Why are they always white!”",
      "normalizedPhrase": "why are they always white",
      "translation": "「為甚麼它們總是白色！」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-why-are-they-always-white",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／顏色要求的理由",
      "decision": "只保留結論",
      "explanation": "Harry 不滿以往產品總是白色。",
      "usefulness": "它解釋為何要提供不同顏色，但語氣是投訴而非生產指示。",
      "rationale": "供應商只需要正面結論 “different colours”；重述對舊產品的抱怨既無助報價，也可能顯得負面。",
      "answerHandling": "只寫不同顏色，不寫「不要總是白色」的內部投訴。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Harry 不滿以往產品總是白色。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它解釋為何要提供不同顏色，但語氣是投訴而非生產指示。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "供應商只需要正面結論 “different colours”；重述對舊產品的抱怨既無助報價，也可能顯得負面。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "只寫不同顏色，不寫「不要總是白色」的內部投訴。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": true,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-why-are-they-always-white",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 20,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-different-colours-good-idea",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "different colours! Good idea!",
      "exactPhrase": "“Yeah — different colours! Good idea!”",
      "normalizedPhrase": "yeah different colours good idea",
      "translation": "「對——不同顏色！好主意！」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-different-colours-good-idea",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／重複確認",
      "decision": "只用來判斷證據狀態",
      "explanation": "Liam Brown 也支持多種顏色。",
      "usefulness": "它加強不同顏色並非單一歌迷的孤立偏好。",
      "rationale": "它沒有新增顏色或產品資料；直接重複會令訂單冗長。",
      "answerHandling": "不另寫確認過程，只保留一次 *different colours*。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Liam Brown 也支持多種顏色。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它加強不同顏色並非單一歌迷的孤立偏好。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "它沒有新增顏色或產品資料；直接重複會令訂單冗長。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不另寫確認過程，只保留一次 *different colours*。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-different-colours-good-idea",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 21,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-what-s-with-lipstick-idea",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "What’s with the lipstick idea!",
      "exactPhrase": "“What’s with the lipstick idea!!! Ug!!”",
      "normalizedPhrase": "what s with the lipstick idea ug",
      "translation": "「唇膏這個主意是怎麼回事！真討厭！」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-what-s-with-lipstick-idea",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／負面偏好",
      "decision": "只用來判斷證據狀態",
      "explanation": "Liam 對 lipstick 提議表示強烈反感。",
      "usefulness": "它與 5 票支持、677 票反對的數據一致，支持排除 lipstick。",
      "rationale": "情緒化留言只控制選擇狀態，不能放入專業商業電郵。",
      "answerHandling": "不寫留言或 lipstick；產品清單直接省略它。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Liam 對 lipstick 提議表示強烈反感。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它與 5 票支持、677 票反對的數據一致，支持排除 lipstick。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "情緒化留言只控制選擇狀態，不能放入專業商業電郵。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫留言或 lipstick；產品清單直接省略它。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-what-s-with-lipstick-idea",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 22,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-bubblegum-lipstick-horrible",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "Bubblegum lipstick — horrible!",
      "exactPhrase": "“Bubblegum lipstick — horrible!”",
      "normalizedPhrase": "bubblegum lipstick horrible",
      "translation": "「Bubblegum 唇膏——很糟糕！」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-bubblegum-lipstick-horrible",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／重複負面偏好",
      "decision": "只用來判斷證據狀態",
      "explanation": "Nancy Kipkirui 亦反對 lipstick。",
      "usefulness": "它再次確認負面投票方向，沒有提出新產品或規格。",
      "rationale": "這是重複、情緒化的選擇證據；排除結論已由票數和其他留言充分成立。",
      "answerHandling": "完全不寫入成品。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Nancy Kipkirui 亦反對 lipstick。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它再次確認負面投票方向，沒有提出新產品或規格。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "這是重複、情緒化的選擇證據；排除結論已由票數和其他留言充分成立。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全不寫入成品。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-bubblegum-lipstick-horrible",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 23,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-soft-toys-are-my-favourite-idea",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "Soft toys are my favourite idea.",
      "exactPhrase": "“Soft toys are my favourite idea.”",
      "normalizedPhrase": "soft toys are my favourite idea",
      "translation": "「軟玩具是我最喜歡的主意。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-soft-toys-are-my-favourite-idea",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／正面偏好",
      "decision": "只用來判斷證據狀態",
      "explanation": "Kashif Chachar 特別支持軟玩具。",
      "usefulness": "它加強 soft toys 的受歡迎程度，並引出具體種類建議。",
      "rationale": "「最喜歡」是個人態度，不是可製造規格；真正的新資料在 teddy bears 和其他動物。",
      "answerHandling": "省略偏好語句，只保留後面的產品細節。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Kashif Chachar 特別支持軟玩具。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它加強 soft toys 的受歡迎程度，並引出具體種類建議。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "「最喜歡」是個人態度，不是可製造規格；真正的新資料在 teddy bears 和其他動物。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "省略偏好語句，只保留後面的產品細節。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-soft-toys-are-my-favourite-idea",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 24,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-love-teddy-bears",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "Love Teddy bears",
      "exactPhrase": "“Love Teddy bears”",
      "normalizedPhrase": "love teddy bears",
      "translation": "「很喜歡泰迪熊。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-love-teddy-bears",
      "tasks": [
        "A"
      ],
      "type": 1,
      "evidenceType": "Task A usable content",
      "typeLabel": "1 Task 1／軟玩具種類",
      "decision": "合併寫入",
      "explanation": "歌迷希望軟玩具包括 teddy bears。",
      "usefulness": "它把籠統的 soft toy animals 具體化為供應商可識別的種類。",
      "rationale": "*Teddy bears* 必須與 soft toys、pandas 及 logo placement 放在同一產品鏈，單獨列出會失去類別和設計關係。",
      "answerHandling": "寫 *soft toys, including teddy bears and pandas…*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "歌迷希望軟玩具包括 teddy bears。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它把籠統的 soft toy animals 具體化為供應商可識別的種類。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "*Teddy bears* 必須與 soft toys、pandas 及 logo placement 放在同一產品鏈，單獨列出會失去類別和設計關係。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *soft toys, including teddy bears and pandas…*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-love-teddy-bears",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 25,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-different-animals-as-well",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "different animals as well",
      "exactPhrase": "“how about different animals as well?”",
      "normalizedPhrase": "how about different animals as well",
      "translation": "「也加入不同動物如何？」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-different-animals-as-well",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／產品範圍提議",
      "decision": "只用來判斷證據狀態",
      "explanation": "Kashif 不希望軟玩具只有 teddy bears，亦想有其他動物。",
      "usefulness": "它為下一位歌迷提出 pandas 提供選擇框架。",
      "rationale": "最終可寫的具體另一種類是 pandas；把籠統 “different animals” 另寫入會擴大未定義的產品範圍。",
      "answerHandling": "不另加 unspecified animals；保留 teddy bears and pandas 的確定結論。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Kashif 不希望軟玩具只有 teddy bears，亦想有其他動物。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它為下一位歌迷提出 pandas 提供選擇框架。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "最終可寫的具體另一種類是 pandas；把籠統 “different animals” 另寫入會擴大未定義的產品範圍。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不另加 unspecified animals；保留 teddy bears and pandas 的確定結論。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-different-animals-as-well",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 26,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-also-pandas",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "Also pandas",
      "exactPhrase": "“Also pandas”",
      "normalizedPhrase": "also pandas",
      "translation": "「也要熊貓。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-also-pandas",
      "tasks": [
        "A"
      ],
      "type": 1,
      "evidenceType": "Task A usable content",
      "typeLabel": "1 Task 1／軟玩具種類",
      "decision": "合併寫入",
      "explanation": "Sweet Bean 提議把 pandas 加入軟玩具系列。",
      "usefulness": "它為 “different animals” 提供一個明確、可訂製的種類。",
      "rationale": "panda 必須與 soft toys 和 teddy bears 合併，否則收件人可能不清楚它是玩具種類而非獨立圖案。",
      "answerHandling": "寫 *soft toys, including teddy bears and pandas.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Sweet Bean 提議把 pandas 加入軟玩具系列。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它為 “different animals” 提供一個明確、可訂製的種類。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "panda 必須與 soft toys 和 teddy bears 合併，否則收件人可能不清楚它是玩具種類而非獨立圖案。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *soft toys, including teddy bears and pandas.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-also-pandas",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 27,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-cos-bubblegum-are-coming-to-china",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "’cos Bubblegum are coming to China",
      "exactPhrase": "“’cos Bubblegum are coming to China”",
      "normalizedPhrase": "cos bubblegum are coming to china",
      "translation": "「因為 Bubblegum 將會來中國。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-cos-bubblegum-are-coming-to-china",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／panda 提議理由",
      "decision": "不寫入答案",
      "explanation": "Sweet Bean 以中國聯想解釋為何選 panda。",
      "usefulness": "它是歌迷個人的設計理由，不是製造規格或正式行程表述。",
      "rationale": "Task 8 只需清楚列 panda soft toys；加入地理理由會浪費篇幅，亦可能把香港／亞洲行程簡化成單一「來中國」。",
      "answerHandling": "只寫 pandas，不交代這個口語理由。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Sweet Bean 以中國聯想解釋為何選 panda。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是歌迷個人的設計理由，不是製造規格或正式行程表述。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 8 只需清楚列 panda soft toys；加入地理理由會浪費篇幅，亦可能把香港／亞洲行程簡化成單一「來中國」。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "只寫 pandas，不交代這個口語理由。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-cos-bubblegum-are-coming-to-china",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 28,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-have-bubblegum-logo",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "have the Bubblegum logo",
      "exactPhrase": "“And have the Bubblegum logo.”",
      "normalizedPhrase": "and have the bubblegum logo",
      "translation": "「並印上 Bubblegum 標誌。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-have-bubblegum-logo",
      "tasks": [
        "A"
      ],
      "type": 1,
      "evidenceType": "Task A usable content",
      "typeLabel": "1 Task 1／軟玩具品牌設計",
      "decision": "合併寫入",
      "explanation": "軟玩具應帶有 Bubblegum logo。",
      "usefulness": "它把一般 teddy bears／pandas 變成樂隊紀念品。",
      "rationale": "logo 要與下一句的 belly placement 和軟玩具種類合併，才能形成完整生產規格。",
      "answerHandling": "寫 *with the Bubblegum logo on their bellies.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "軟玩具應帶有 Bubblegum logo。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它把一般 teddy bears／pandas 變成樂隊紀念品。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "logo 要與下一句的 belly placement 和軟玩具種類合併，才能形成完整生產規格。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *with the Bubblegum logo on their bellies.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-have-bubblegum-logo",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 29,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-on-belly",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "On the belly!",
      "exactPhrase": "“Where? On the belly!”",
      "normalizedPhrase": "where on the belly",
      "translation": "「印在哪裡？印在肚子上！」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-on-belly",
      "tasks": [
        "A"
      ],
      "type": 1,
      "evidenceType": "Task A usable content",
      "typeLabel": "1 Task 1／logo 位置",
      "decision": "合併寫入",
      "explanation": "Bubblegum logo 應放在軟玩具腹部。",
      "usefulness": "它滿足 Ultimatum 所要求的 printed text/picture placement 資料。",
      "rationale": "*On the belly* 本身沒有說明甚麼物件或甚麼圖案；必須與 logo 和 soft toys 合併。",
      "answerHandling": "使用完整規格 *the Bubblegum logo printed on each toy’s belly.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Bubblegum logo 應放在軟玩具腹部。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它滿足 Ultimatum 所要求的 printed text/picture placement 資料。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "*On the belly* 本身沒有說明甚麼物件或甚麼圖案；必須與 logo 和 soft toys 合併。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "使用完整規格 *the Bubblegum logo printed on each toy’s belly.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-on-belly",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 30,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-i-d-also-buy-key-chains",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "I’d also buy key chains.",
      "exactPhrase": "“I’d also buy key chains.”",
      "normalizedPhrase": "i d also buy key chains",
      "translation": "「我也會購買鎖匙扣。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-i-d-also-buy-key-chains",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／購買意欲證據",
      "decision": "只用來判斷證據狀態",
      "explanation": "Sweet Bean 亦表示有意購買 keychains。",
      "usefulness": "它與 567 票支持互相印證，支持保留 keychains 產品。",
      "rationale": "個人購買意欲只控制選擇狀態，沒有新增材質或設計。",
      "answerHandling": "不寫留言者意欲；保留通過選擇的 keychain 規格。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Sweet Bean 亦表示有意購買 keychains。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它與 567 票支持互相印證，支持保留 keychains 產品。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "個人購買意欲只控制選擇狀態，沒有新增材質或設計。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫留言者意欲；保留通過選擇的 keychain 規格。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-i-d-also-buy-key-chains",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 31,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-key-chains-are-cool",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "Key chains are cool",
      "exactPhrase": "“Key chains are cool”",
      "normalizedPhrase": "key chains are cool",
      "translation": "「鎖匙扣很不錯。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-key-chains-are-cool",
      "tasks": [
        "A"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／正面偏好",
      "decision": "只用來判斷證據狀態",
      "explanation": "Maggie Wang 支持 keychains。",
      "usefulness": "它引出她對 metal／plastic 的關鍵材質修正。",
      "rationale": "“cool” 是態度，不是產品規格；獨立寫入商業電郵沒有作用。",
      "answerHandling": "省略評價，直接採用材質要求。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Maggie Wang 支持 keychains。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它引出她對 metal／plastic 的關鍵材質修正。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "“cool” 是態度，不是產品規格；獨立寫入商業電郵沒有作用。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "省略評價，直接採用材質要求。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-key-chains-are-cool",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 32,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-metal",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "metal",
      "exactPhrase": "“metal”",
      "normalizedPhrase": "metal",
      "translation": "「金屬製。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-metal",
      "tasks": [
        "A"
      ],
      "type": 1,
      "evidenceType": "Task A usable content",
      "typeLabel": "1 Task 1／keychain 材質",
      "decision": "合併寫入",
      "explanation": "keychains 應以金屬製造。",
      "usefulness": "它是 Ultimatum 需要的 basic material specification。",
      "rationale": "“metal” 必須和 keychains 及 “not plastic” 合併，才能保留正面要求和明確排除。",
      "answerHandling": "寫 *metal Bubblegum keychains, rather than plastic ones.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "keychains 應以金屬製造。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是 Ultimatum 需要的 basic material specification。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "“metal” 必須和 keychains 及 “not plastic” 合併，才能保留正面要求和明確排除。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *metal Bubblegum keychains, rather than plastic ones.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-metal",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 33,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-not-plastic",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": null,
      "heading": "NOT plastic",
      "exactPhrase": "“NOT plastic!!!!”",
      "normalizedPhrase": "not plastic",
      "translation": "「不要塑膠製！」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-bubblegum-myface-not-plastic",
      "tasks": [
        "A"
      ],
      "type": 1,
      "evidenceType": "Task A usable content",
      "typeLabel": "1 Task 1／keychain 負面材質限制",
      "decision": "合併寫入",
      "explanation": "歌迷明確排除 plastic keychains。",
      "usefulness": "它防止供應商以較常見的塑膠材料替代金屬。",
      "rationale": "若只寫 “metal”，主要要求已在，但來源特別強調排除 plastic；完整合併可避免歧義且只增加極少字數。",
      "answerHandling": "與 metal 合併成 *metal, not plastic, keychains*，不用保留多個感嘆號。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "歌迷明確排除 plastic keychains。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它防止供應商以較常見的塑膠材料替代金屬。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "若只寫 “metal”，主要要求已在，但來源特別強調排除 plastic；完整合併可避免歧義且只增加極少字數。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "與 metal 合併成 *metal, not plastic, keychains*，不用保留多個感嘆號。"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-not-plastic",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 34,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-bubblegum-myface-myface-interface-and-page-furniture",
      "sourceId": "bubblegum-myface",
      "printedPage": 5,
      "readerPage": 5,
      "sectionSelector": "#page-5 .bubble-myface",
      "scopeSelector": "#page-5 .bubble-myface",
      "targetSelector": "#page-5 .myface-window > .browser-bar, #page-5 .myface-window > .browser-strip",
      "heading": "Visual element: MyFace interface and page furniture",
      "exactPhrase": "Browser menus, toolbar buttons, decorative icons, repeated borders, the exam code and page-navigation footer surround the evidentiary post, rows and comments.",
      "normalizedPhrase": "browser menus toolbar buttons decorative icons repeated borders the exam code and page navigation footer surround the evidentiary post rows and comments",
      "translation": "瀏覽器選單、工具列按鈕、裝飾圖示、邊框、試卷編號和翻頁提示圍繞真正有證據作用的帖文、投票列和留言。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-bubblegum-myface-myface-interface-and-page-furniture",
      "tasks": [
        "A"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／頁面裝飾和介面",
      "decision": "不寫入答案",
      "explanation": "頁面含有模擬社交網站和試卷版面的非內容元素。",
      "usefulness": "工具列和頁腳協助呈現來源，但沒有產品、數量、設計或批准意思。",
      "rationale": "只有互動圖例、票數及留言具有獨立證據功能；其餘元素刪去後，Task 8 決定完全不變。",
      "answerHandling": "全部省略，不把介面字樣或試卷頁碼寫入商業電郵。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "頁面含有模擬社交網站和試卷版面的非內容元素。"
        },
        {
          "label": "這句有甚麼用",
          "text": "工具列和頁腳協助呈現來源，但沒有產品、數量、設計或批准意思。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "只有互動圖例、票數及留言具有獨立證據功能；其餘元素刪去後，Task 8 決定完全不變。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "全部省略，不把介面字樣或試卷頁碼寫入商業電郵。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-bubblegum-myface-myface-interface-and-page-furniture",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 2,
      "sourceUnitOrder": 35,
      "sequenceTask": "A"
    },
    {
      "id": "2015-data-anca-email-anca-ma-reply-and-date",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": "#page-6 .email-window > .email-headers",
      "heading": "Visual element: Anca Ma reply and date",
      "exactPhrase": "The current message is headed as an email from Anca Ma to Starsky Chung and is dated 10 April 2015, above the embedded original enquiry.",
      "normalizedPhrase": "the current message is headed as an email from anca ma to starsky chung and is dated 10 april 2015 above the embedded original enquiry",
      "translation": "現有訊息標明由 Anca Ma 寄給 Starsky Chung，日期為 2015 年 4 月 10 日，下方嵌有原先查詢。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-anca-email-anca-ma-reply-and-date",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／電郵串和時間次序",
      "decision": "只用來判斷證據狀態",
      "explanation": "10 April 的訊息是對 2 April 首次查詢的回覆。",
      "usefulness": "它證明 Task 9 是 thread continuation，也把 Anca 的問題放在後來 13 April Skype reassurances 之前。",
      "rationale": "日期和框架控制回覆關係，卻不必在正文逐一交代收發時間。",
      "answerHandling": "開首感謝她的回覆並承接所需資料，不把完整 header 寫進正文。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "10 April 的訊息是對 2 April 首次查詢的回覆。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它證明 Task 9 是 thread continuation，也把 Anca 的問題放在後來 13 April Skype reassurances 之前。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "日期和框架控制回覆關係，卻不必在正文逐一交代收發時間。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "開首感謝她的回覆並承接所需資料，不把完整 header 寫進正文。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-anca-email-anca-ma-reply-and-date",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 0,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-thank-you-for-your-enquiry",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": null,
      "heading": "Thank you for your enquiry…",
      "exactPhrase": "“Thank you for your enquiry about filming a pop video at The Peak Sky Deck.”",
      "normalizedPhrase": "thank you for your enquiry about filming a pop video at the peak sky deck",
      "translation": "「感謝你查詢在 The Peak Sky Deck 拍攝流行音樂影片一事。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-anca-email-thank-you-for-your-enquiry",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／既有電郵主題",
      "decision": "只控制語氣／格式",
      "explanation": "Anca 確認已收到 Starsky 的拍攝查詢。",
      "usefulness": "它確立雙方已經有聯絡，並提供 Task 9 回覆開首的共同主題。",
      "rationale": "Starsky 不應逐字把對方的謝語寄回去；需要保留的是承接來函的禮貌和 thread coherence。",
      "answerHandling": "可寫 *Thank you for your reply regarding our request to film at the Peak Sky Deck.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Anca 確認已收到 Starsky 的拍攝查詢。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它確立雙方已經有聯絡，並提供 Task 9 回覆開首的共同主題。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Starsky 不應逐字把對方的謝語寄回去；需要保留的是承接來函的禮貌和 thread coherence。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可寫 *Thank you for your reply regarding our request to film at the Peak Sky Deck.*"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-anca-email-thank-you-for-your-enquiry",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 1,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-still-under-discussion-with-board",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": null,
      "heading": "still under discussion with the board",
      "exactPhrase": "“The matter is still under discussion with the board.”",
      "normalizedPhrase": "the matter is still under discussion with the board",
      "translation": "「此事仍由董事會商議中。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-anca-email-still-under-discussion-with-board",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／尚未批准",
      "decision": "只用來判斷證據狀態",
      "explanation": "截至 10 April，Peak 董事會尚未就拍攝作最後決定。",
      "usefulness": "它防止 Task 9 把拍攝時間、關閉場地或其他安排寫成已獲場地方批准。",
      "rationale": "回覆的目的正是爭取批准；重述內部商議狀態不是必需，但必須保持請求語氣。",
      "answerHandling": "使用 *we hope you will approve* 或 *we would be grateful for permission*，不可寫 *as agreed by the board*。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "截至 10 April，Peak 董事會尚未就拍攝作最後決定。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它防止 Task 9 把拍攝時間、關閉場地或其他安排寫成已獲場地方批准。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "回覆的目的正是爭取批准；重述內部商議狀態不是必需，但必須保持請求語氣。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "使用 *we hope you will approve* 或 *we would be grateful for permission*，不可寫 *as agreed by the board*。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": true,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-anca-email-still-under-discussion-with-board",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 2,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-we-do-not-normally-entertain-such-requests",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": null,
      "heading": "we do not normally entertain such requests",
      "exactPhrase": "“we do not normally entertain such requests”",
      "normalizedPhrase": "we do not normally entertain such requests",
      "translation": "「我們通常不會接受這類要求。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-anca-email-we-do-not-normally-entertain-such-requests",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／機構立場",
      "decision": "只用來判斷證據狀態",
      "explanation": "Peak 對外借場地拍片持保留態度，批准並非常規。",
      "usefulness": "它提高 Task 9 說服和 reassurance 的必要性，但不是要由 Starsky 重複給對方聽的賣點。",
      "rationale": "寫回「你們通常不接受」會顯得對抗，亦不填補任何官方內容點。",
      "answerHandling": "不直接重述；以有禮而充分的理由和保障回應其保留。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Peak 對外借場地拍片持保留態度，批准並非常規。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它提高 Task 9 說服和 reassurance 的必要性，但不是要由 Starsky 重複給對方聽的賣點。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "寫回「你們通常不接受」會顯得對抗，亦不填補任何官方內容點。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不直接重述；以有禮而充分的理由和保障回應其保留。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-anca-email-we-do-not-normally-entertain-such-requests",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 3,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-more-information-before-reaching-our-final-decision",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": null,
      "heading": "more information … before reaching our final decision",
      "exactPhrase": "“we would like some more information from you before reaching our final decision”",
      "normalizedPhrase": "we would like some more information from you before reaching our final decision",
      "translation": "「在作最後決定前，我們希望你提供更多資料。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-anca-email-more-information-before-reaching-our-final-decision",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／有條件的決策程序",
      "decision": "只控制語氣／格式",
      "explanation": "董事會會在收到選址、效益和拍攝細節後才決定。",
      "usefulness": "它使 Task 9 成為資料完整的 follow-up，而非單純催促批准。",
      "rationale": "這句沒有具體答案事實；真正要寫的是後面每個問題的證據化回答。",
      "answerHandling": "以 *I am pleased to provide the further information you requested* 承接，然後逐項回應。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "董事會會在收到選址、效益和拍攝細節後才決定。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它使 Task 9 成為資料完整的 follow-up，而非單純催促批准。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "這句沒有具體答案事實；真正要寫的是後面每個問題的證據化回答。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "以 *I am pleased to provide the further information you requested* 承接，然後逐項回應。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-anca-email-more-information-before-reaching-our-final-decision",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 4,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-why-you-wish-to-film-here-specifically",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": null,
      "heading": "why you wish to film here specifically",
      "exactPhrase": "“why you wish to film here specifically”",
      "normalizedPhrase": "why you wish to film here specifically",
      "translation": "「為甚麼特別希望在這裡拍攝。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-anca-email-why-you-wish-to-film-here-specifically",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 9 選址問題",
      "decision": "只作指路",
      "explanation": "Anca 要求一個 Peak-specific filming reason。",
      "usefulness": "它指向歌名 “Around the World with You” 和在世界各地著名地標拍攝的概念。",
      "rationale": "問題本身不是答案；直接寫「你問為何選這裡」仍未提供理由。",
      "answerHandling": "合併歌曲名稱、world landmarks 概念和 Peak 作為香港地標的身份來回答。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Anca 要求一個 Peak-specific filming reason。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它指向歌名 “Around the World with You” 和在世界各地著名地標拍攝的概念。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "問題本身不是答案；直接寫「你問為何選這裡」仍未提供理由。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "合併歌曲名稱、world landmarks 概念和 Peak 作為香港地標的身份來回答。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-anca-email-why-you-wish-to-film-here-specifically",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 5,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-how-it-would-benefit-peak-sky-deck",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": null,
      "heading": "how it would benefit The Peak Sky Deck",
      "exactPhrase": "“how it would benefit The Peak Sky Deck”",
      "normalizedPhrase": "how it would benefit the peak sky deck",
      "translation": "「拍攝會如何令 The Peak Sky Deck 受惠。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-anca-email-how-it-would-benefit-peak-sky-deck",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 9 場地效益問題",
      "decision": "只作指路",
      "explanation": "Anca 要求具體說明對場地本身的宣傳價值。",
      "usefulness": "它指向 27% 認知度及「TV、movies and music videos」令其他地標廣為人知的對照證據。",
      "rationale": "問句沒有自行證明效益；必須用旅遊表格和歌曲拍攝概念完成推理。",
      "answerHandling": "說明影片可提高 Peak 作為國際旅遊地標的認知度，不自行保證確切增幅。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Anca 要求具體說明對場地本身的宣傳價值。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它指向 27% 認知度及「TV、movies and music videos」令其他地標廣為人知的對照證據。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "問句沒有自行證明效益；必須用旅遊表格和歌曲拍攝概念完成推理。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "說明影片可提高 Peak 作為國際旅遊地標的認知度，不自行保證確切增幅。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-anca-email-how-it-would-benefit-peak-sky-deck",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 6,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-or-even-hong-kong-tourism-in-general",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": null,
      "heading": "or even Hong Kong tourism in general",
      "exactPhrase": "“or even Hong Kong tourism in general”",
      "normalizedPhrase": "or even hong kong tourism in general",
      "translation": "「甚至香港旅遊業整體會如何受惠。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-anca-email-or-even-hong-kong-tourism-in-general",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 9 旅遊效益問題",
      "decision": "只作指路",
      "explanation": "除 Peak 本身外，Anca 也要求說明對香港旅遊的廣泛好處。",
      "usefulness": "它指向 USA／Europe 旅客最喜歡 visiting landmarks 的圓形圖證據。",
      "rationale": "問題只定義所需效益範圍；具體答案須由第二項調查建立。",
      "answerHandling": "可說影片提高香港地標曝光，因而有望吸引更多美國及歐洲旅客；不可虛構人數或百分比。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "除 Peak 本身外，Anca 也要求說明對香港旅遊的廣泛好處。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它指向 USA／Europe 旅客最喜歡 visiting landmarks 的圓形圖證據。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "問題只定義所需效益範圍；具體答案須由第二項調查建立。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可說影片提高香港地標曝光，因而有望吸引更多美國及歐洲旅客；不可虛構人數或百分比。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-anca-email-or-even-hong-kong-tourism-in-general",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 7,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-another-issue-is-actual-filming",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": null,
      "heading": "Another issue is the actual filming.",
      "exactPhrase": "“Another issue is the actual filming. We would require further details.”",
      "normalizedPhrase": "another issue is the actual filming we would require further details",
      "translation": "「另一問題是實際拍攝安排，我們需要更多細節。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-anca-email-another-issue-is-actual-filming",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／拍攝細節路線",
      "decision": "只作指路",
      "explanation": "Anca 把討論由選址效益轉到實際運作。",
      "usefulness": "它引出 disruption、security 和 heavy equipment 三組 concerns。",
      "rationale": "過渡句沒有提供拍攝時間或措施；直接寫入只會重述對方要求。",
      "answerHandling": "在電郵中另設一段清楚交代 closure、midnight filming、secrecy、noise 和 heavy items。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Anca 把討論由選址效益轉到實際運作。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它引出 disruption、security 和 heavy equipment 三組 concerns。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "過渡句沒有提供拍攝時間或措施；直接寫入只會重述對方要求。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "在電郵中另設一段清楚交代 closure、midnight filming、secrecy、noise 和 heavy items。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-anca-email-another-issue-is-actual-filming",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 8,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-filming-will-be-too-disruptive-to-our-operations",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": null,
      "heading": "filming will be too disruptive to our operations",
      "exactPhrase": "“we are rather worried that your filming will be too disruptive to our operations”",
      "normalizedPhrase": "we are rather worried that your filming will be too disruptive to our operations",
      "translation": "「我們頗擔心拍攝會過度干擾場地運作。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-anca-email-filming-will-be-too-disruptive-to-our-operations",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 9 營運疑慮",
      "decision": "只作指路",
      "explanation": "Peak 擔心拍攝影響正常營業和管理。",
      "usefulness": "它要求用 after-business-hours、midnight-to-6 a.m. 和 whole-building closure 回應。",
      "rationale": "concern 不是已發生的效果，也不是答覆本身；直接重複只會強化負面印象。",
      "answerHandling": "以正面 reassurance 回答，例如拍攝只在午夜後、場地關門後進行六小時。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Peak 擔心拍攝影響正常營業和管理。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它要求用 after-business-hours、midnight-to-6 a.m. 和 whole-building closure 回應。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "concern 不是已發生的效果，也不是答覆本身；直接重複只會強化負面印象。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "以正面 reassurance 回答，例如拍攝只在午夜後、場地關門後進行六小時。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-anca-email-filming-will-be-too-disruptive-to-our-operations",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 9,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-e-g-security-issues",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": null,
      "heading": "e.g. security issues",
      "exactPhrase": "“e.g. security issues, etc.”",
      "normalizedPhrase": "e g security issues etc",
      "translation": "「例如保安問題等。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-anca-email-e-g-security-issues",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 9 保安疑慮",
      "decision": "只作指路",
      "explanation": "營運干擾特別包括歌迷聚集等保安風險。",
      "usefulness": "它指向 13 April Skype chat 的秘密地點、禁止 tweets／Facebook 和不會有歌迷到場。",
      "rationale": "原句只提出 concern，沒有獨立 reassurance；“etc.” 也不能用來發明其他風險。",
      "answerHandling": "不重述模糊 *security issues*；直接保證地點保密，因此不會吸引歌迷。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "營運干擾特別包括歌迷聚集等保安風險。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它指向 13 April Skype chat 的秘密地點、禁止 tweets／Facebook 和不會有歌迷到場。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "原句只提出 concern，沒有獨立 reassurance；“etc.” 也不能用來發明其他風險。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不重述模糊 *security issues*；直接保證地點保密，因此不會吸引歌迷。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-anca-email-e-g-security-issues",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 10,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-what-heavy-equipment-you-intend-to-bring",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": null,
      "heading": "what heavy equipment you intend to bring",
      "exactPhrase": "“We would also need to know what heavy equipment you intend to bring”",
      "normalizedPhrase": "we would also need to know what heavy equipment you intend to bring",
      "translation": "「我們也需要知道你們會帶來哪些重型器材。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-anca-email-what-heavy-equipment-you-intend-to-bring",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 9 器材選擇問題",
      "decision": "只作指路",
      "explanation": "Anca 只要求列出符合其 heavy 定義的器材。",
      "usefulness": "它把問題連到 Eduardo 的設備表，而不是要求抄下全部七列。",
      "rationale": "問題本身沒有設備名稱；必須先套用下一句的 40 kg 閾值。",
      "answerHandling": "只列出 camera crane 和 lights with stands，因為只有它們各自超過 40 kg。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Anca 只要求列出符合其 heavy 定義的器材。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它把問題連到 Eduardo 的設備表，而不是要求抄下全部七列。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "問題本身沒有設備名稱；必須先套用下一句的 40 kg 閾值。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "只列出 camera crane 和 lights with stands，因為只有它們各自超過 40 kg。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-anca-email-what-heavy-equipment-you-intend-to-bring",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 11,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-individual-items-that-weigh-over-40kg",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": null,
      "heading": "individual items that weigh over 40kg",
      "exactPhrase": "“individual items that weigh over 40kg”",
      "normalizedPhrase": "individual items that weigh over 40kg",
      "translation": "「單件重量超過 40 公斤的器材。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-anca-email-individual-items-that-weigh-over-40kg",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／重型器材門檻",
      "decision": "只用來判斷證據狀態",
      "explanation": "“heavy equipment” 按每一件器材判斷，門檻是超過 40 kg。",
      "usefulness": "它選出 60 kg camera crane 和 45 kg lights with stands，排除 6、10、10、3、4 kg 的其他列。",
      "rationale": "閾值控制選擇，但 Task 9 的正式內容點是列出兩件 heavy items；官方核對也不要求把 40 kg 定義重述。",
      "answerHandling": "直接寫 *The only heavy items will be a 60 kg camera crane and 45 kg lights with stands*；不另寫 40 kg 門檻。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "“heavy equipment” 按每一件器材判斷，門檻是超過 40 kg。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它選出 60 kg camera crane 和 45 kg lights with stands，排除 6、10、10、3、4 kg 的其他列。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "閾值控制選擇，但 Task 9 的正式內容點是列出兩件 heavy items；官方核對也不要求把 40 kg 定義重述。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "直接寫 *The only heavy items will be a 60 kg camera crane and 45 kg lights with stands*；不另寫 40 kg 門檻。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-anca-email-individual-items-that-weigh-over-40kg",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 12,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-anca-ma-sign-off-and-role",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": "#page-6 .email-content > .bilingual:nth-of-type(4), #page-6 .email-content > .bilingual:nth-of-type(5), #page-6 .email-content > .bilingual:nth-of-type(6)",
      "heading": "Visual element: Anca Ma sign-off and role",
      "exactPhrase": "The reply ends “Yours sincerely”, followed by “Ms. Anca Ma”, “Manager” and “The Peak Sky Deck”.",
      "normalizedPhrase": "the reply ends yours sincerely followed by ms anca ma manager and the peak sky deck",
      "translation": "回覆以 “Yours sincerely” 結尾，並列出 Ms Anca Ma、Manager 和 The Peak Sky Deck。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-anca-email-anca-ma-sign-off-and-role",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／收件人身分和關係",
      "decision": "只控制語氣／格式",
      "explanation": "Anca 是 Peak Sky Deck 經理，並以正式商業身分回覆。",
      "usefulness": "它支持 *Dear Ms Ma* 和正式、有禮的 follow-up tone。",
      "rationale": "她的職位控制關係和權限，但不必在正文向她介紹她自己。",
      "answerHandling": "以姓氏稱呼並保持專業語氣，不把完整 sign-off 複製到正文。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Anca 是 Peak Sky Deck 經理，並以正式商業身分回覆。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它支持 *Dear Ms Ma* 和正式、有禮的 follow-up tone。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "她的職位控制關係和權限，但不必在正文向她介紹她自己。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "以姓氏稱呼並保持專業語氣，不把完整 sign-off 複製到正文。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-anca-email-anca-ma-sign-off-and-role",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 13,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-original-message-boundary",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": "#page-6 .quoted-email > h3",
      "heading": "Visual element: original-message boundary",
      "exactPhrase": "A horizontal divider labelled “Original Message” separates Anca Ma’s current reply from Starsky’s earlier email.",
      "normalizedPhrase": "a horizontal divider labelled original message separates anca ma s current reply from starsky s earlier email",
      "translation": "標有 “Original Message” 的分隔線把 Anca 的現有回覆與 Starsky 較早的電郵分開。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-anca-email-original-message-boundary",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／電郵串時間邊界",
      "decision": "只用來判斷證據狀態",
      "explanation": "分隔線以下不是 Anca 在 10 April 新寫的內容，而是 2 April 的原始查詢。",
      "usefulness": "它防止把 Starsky 的提議誤歸給 Anca，或把初次 enquiry 誤當場地批准。",
      "rationale": "視覺邊界控制作者和時序，但不屬外發電郵的正文內容。",
      "answerHandling": "不描述分隔線；寫作時保留「我方原先提議／對方其後回覆」的正確關係。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "分隔線以下不是 Anca 在 10 April 新寫的內容，而是 2 April 的原始查詢。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它防止把 Starsky 的提議誤歸給 Anca，或把初次 enquiry 誤當場地批准。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "視覺邊界控制作者和時序，但不屬外發電郵的正文內容。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不描述分隔線；寫作時保留「我方原先提議／對方其後回覆」的正確關係。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-anca-email-original-message-boundary",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 14,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-original-enquiry-header",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": "#page-6 .quoted-email > p",
      "heading": "Visual element: original enquiry header",
      "exactPhrase": "The embedded header identifies Anca Ma as recipient, Starsky Chung as sender and 2 April 2015 as the original-message date.",
      "normalizedPhrase": "the embedded header identifies anca ma as recipient starsky chung as sender and 2 april 2015 as the original message date",
      "translation": "嵌入的電郵標頭顯示收件人是 Anca Ma、寄件人是 Starsky Chung，原始訊息日期為 2015 年 4 月 2 日。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-anca-email-original-enquiry-header",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／既有聯絡關係",
      "decision": "只控制語氣／格式",
      "explanation": "Starsky 已在 2 April 聯絡 Anca，Task 9 由同一寫作者跟進同一收件人。",
      "usefulness": "它確立 thread coherence 和寫作者／讀者身分。",
      "rationale": "header 不需逐字出現在正文；但忽略它會令電郵錯寫成首次聯絡。",
      "answerHandling": "開首明確承接 *your reply to my earlier enquiry*，並由 Starsky 正確署名。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Starsky 已在 2 April 聯絡 Anca，Task 9 由同一寫作者跟進同一收件人。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它確立 thread coherence 和寫作者／讀者身分。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "header 不需逐字出現在正文；但忽略它會令電郵錯寫成首次聯絡。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "開首明確承接 *your reply to my earlier enquiry*，並由 Starsky 正確署名。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-anca-email-original-enquiry-header",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 15,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-blank-subject-field",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": "#page-6 .quoted-email > p",
      "heading": "Visual element: blank subject field",
      "exactPhrase": "The original enquiry’s “Subject:” line is visibly blank.",
      "normalizedPhrase": "the original enquiry s subject line is visibly blank",
      "translation": "原始查詢的 “Subject:” 一欄清楚留空。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-anca-email-blank-subject-field",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 9 主題欄修正",
      "decision": "只控制語氣／格式",
      "explanation": "2 April 的原始電郵沒有填寫主題。",
      "usefulness": "這項可見空白與正式評核要求「主題要足以在 inbox 辨認」結合，支持 Task 9 新電郵使用清楚 subject。",
      "rationale": "空白本身不是事件內容，亦不能單獨證明失誤；它只控制新成品格式，不能寫成正文句子。",
      "answerHandling": "提供如 *Bubblegum filming at the Peak Sky Deck on 19 May* 的具體 subject。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "2 April 的原始電郵沒有填寫主題。"
        },
        {
          "label": "這句有甚麼用",
          "text": "這項可見空白與正式評核要求「主題要足以在 inbox 辨認」結合，支持 Task 9 新電郵使用清楚 subject。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "空白本身不是事件內容，亦不能單獨證明失誤；它只控制新成品格式，不能寫成正文句子。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "提供如 *Bubblegum filming at the Peak Sky Deck on 19 May* 的具體 subject。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-anca-email-blank-subject-field",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 16,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-an-initial-enquiry",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": null,
      "heading": "an initial enquiry",
      "exactPhrase": "“I am writing to make an initial enquiry”",
      "normalizedPhrase": "i am writing to make an initial enquiry",
      "translation": "「我來函作初步查詢。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-anca-email-an-initial-enquiry",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／早期程序狀態",
      "decision": "只用來判斷證據狀態",
      "explanation": "2 April 的訊息只是第一次查詢，沒有聲稱已有安排或批准。",
      "usefulness": "它與 10 April 的未決回覆共同證明 Task 9 是第二輪資料補充。",
      "rationale": "新電郵若再稱 *initial enquiry* 會破壞 thread coherence；需要保留的只是後續狀態。",
      "answerHandling": "改用 *following your reply to my enquiry*，不可把跟進信寫成第一次接觸。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "2 April 的訊息只是第一次查詢，沒有聲稱已有安排或批准。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它與 10 April 的未決回覆共同證明 Task 9 是第二輪資料補充。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "新電郵若再稱 *initial enquiry* 會破壞 thread coherence；需要保留的只是後續狀態。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "改用 *following your reply to my enquiry*，不可把跟進信寫成第一次接觸。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-anca-email-an-initial-enquiry",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 17,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-filming-a-video-at-peak-sky-deck",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": null,
      "heading": "filming a video … at The Peak Sky Deck",
      "exactPhrase": "“the possibility of filming a video of the British pop group Bubblegum at The Peak Sky Deck”",
      "normalizedPhrase": "the possibility of filming a video of the british pop group bubblegum at the peak sky deck",
      "translation": "「在 The Peak Sky Deck 為英國流行樂隊 Bubblegum 拍攝影片的可能性。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-anca-email-filming-a-video-at-peak-sky-deck",
      "tasks": [
        "B"
      ],
      "type": 2,
      "evidenceType": "Task B usable content",
      "typeLabel": "2 Task 2／既有拍攝請求",
      "decision": "合併寫入",
      "explanation": "原始申請要求在 Peak 為 Bubblegum 拍攝音樂影片。",
      "usefulness": "它提供 follow-up subject／opening 所需的樂隊、行動和地點。",
      "rationale": "完整識別還需 19 May 日期和歌曲名稱；單獨重述也不能說明選址理由。",
      "answerHandling": "與日期合併成 *our request to film Bubblegum’s music video at the Peak Sky Deck on 19 May.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "原始申請要求在 Peak 為 Bubblegum 拍攝音樂影片。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它提供 follow-up subject／opening 所需的樂隊、行動和地點。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "完整識別還需 19 May 日期和歌曲名稱；單獨重述也不能說明選址理由。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "與日期合併成 *our request to film Bubblegum’s music video at the Peak Sky Deck on 19 May.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-anca-email-filming-a-video-at-peak-sky-deck",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 18,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-date-would-be-may-19",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": null,
      "heading": "The date … would be May 19",
      "exactPhrase": "“The date of the filming would be May 19 this year.”",
      "normalizedPhrase": "the date of the filming would be may 19 this year",
      "translation": "「拍攝日期擬定為今年 5 月 19 日。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-anca-email-date-would-be-may-19",
      "tasks": [
        "B"
      ],
      "type": 2,
      "evidenceType": "Task B usable content",
      "typeLabel": "2 Task 2／擬定拍攝日期",
      "decision": "合併寫入",
      "explanation": "我方要求在 19 May 拍攝。",
      "usefulness": "它讓 subject 和 opening 清楚識別申請，也把拍攝與 18 May Atlantic Plaza 表演分開。",
      "rationale": "日期仍屬 proposal，不能寫成場地已確認；須與 request wording 和 Peak 地點合併。",
      "answerHandling": "寫 *our proposed filming on 19 May* 或 *our request to film … on 19 May*，不寫 *the confirmed shoot*。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "我方要求在 19 May 拍攝。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它讓 subject 和 opening 清楚識別申請，也把拍攝與 18 May Atlantic Plaza 表演分開。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "日期仍屬 proposal，不能寫成場地已確認；須與 request wording 和 Peak 地點合併。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *our proposed filming on 19 May* 或 *our request to film … on 19 May*，不寫 *the confirmed shoot*。"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-anca-email-date-would-be-may-19",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 19,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-anca-email-starsky-s-original-sign-off-and-role",
      "sourceId": "anca-email",
      "printedPage": 6,
      "readerPage": 6,
      "sectionSelector": "#page-6 .bubble-email",
      "scopeSelector": "#page-6 .bubble-email",
      "targetSelector": "#page-6 .quoted-email > .bilingual:nth-of-type(4)",
      "heading": "Visual element: Starsky’s original sign-off and role",
      "exactPhrase": "The original enquiry ends “Yours sincerely”, followed by “Starsky Chung”, “Administrative Officer” and “North Star Artists”.",
      "normalizedPhrase": "the original enquiry ends yours sincerely followed by starsky chung administrative officer and north star artists",
      "translation": "原始查詢以 “Yours sincerely” 結尾，並列出 Starsky Chung、Administrative Officer 和 North Star Artists。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-anca-email-starsky-s-original-sign-off-and-role",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 9 署名格式",
      "decision": "只控制語氣／格式",
      "explanation": "Starsky 的正式職銜和公司署名已在既有電郵串中確立。",
      "usefulness": "它提供 Task 9 可沿用的專業 closing，並確認他代表公司而非私人身份寫信。",
      "rationale": "sign-off 不屬正文內容，但若遺漏或誤用 Malcolm 名字，寫作者身分會錯。",
      "answerHandling": "以合適 complimentary close，加上 Starsky Chung、Administrative Officer 和 North Star Artists。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Starsky 的正式職銜和公司署名已在既有電郵串中確立。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它提供 Task 9 可沿用的專業 closing，並確認他代表公司而非私人身份寫信。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "sign-off 不屬正文內容，但若遺漏或誤用 Malcolm 名字，寫作者身分會錯。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "以合適 complimentary close，加上 Starsky Chung、Administrative Officer 和 North Star Artists。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-anca-email-starsky-s-original-sign-off-and-role",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 3,
      "sourceUnitOrder": 20,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-article-from-hong-kong-economic-times",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": null,
      "heading": "Article from The Hong Kong Economic Times",
      "exactPhrase": "“Article from The Hong Kong Economic Times”",
      "normalizedPhrase": "article from the hong kong economic times",
      "translation": "「《香港經濟日報》的文章。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-hket-article-article-from-hong-kong-economic-times",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／旅遊證據來源",
      "decision": "只作指路",
      "explanation": "以下旅遊調查、表格和引述來自報章文章。",
      "usefulness": "它確立來源框架，並把表格數據與 Harold Tam 的個人評論分開。",
      "rationale": "報章名稱不是 Task 9 的說服內容；真正有用的是調查人口、數據和可支持的結論。",
      "answerHandling": "不必提報章名稱，直接以 *a tourism survey* 簡潔引入可靠數據。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "以下旅遊調查、表格和引述來自報章文章。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它確立來源框架，並把表格數據與 Harold Tam 的個人評論分開。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "報章名稱不是 Task 9 的說服內容；真正有用的是調查人口、數據和可支持的結論。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不必提報章名稱，直接以 *a tourism survey* 簡潔引入可靠數據。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-hket-article-article-from-hong-kong-economic-times",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 0,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-hong-kong-s-landmarks-still-not-on-tourist-map",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": null,
      "heading": "Hong Kong’s landmarks still not on the tourist map",
      "exactPhrase": "“Hong Kong’s landmarks still not on the tourist map”",
      "normalizedPhrase": "hong kong s landmarks still not on the tourist map",
      "translation": "「香港地標在旅客心目中仍未廣為人知。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-hket-article-hong-kong-s-landmarks-still-not-on-tourist-map",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／編輯式總結",
      "decision": "只保留結論",
      "explanation": "標題把調查概括為香港地標國際認知度不足。",
      "usefulness": "它指出 Task 9 的核心宣傳問題，但標題仍是報章的概括，不是獨立量度。",
      "rationale": "答案應保留「認知度低」的結論，並由 Peak 27% 等數據支持，而非照抄比喻式 headline。",
      "answerHandling": "可寫 *Hong Kong landmarks, including the Peak Sky Deck, are not widely recognised overseas.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "標題把調查概括為香港地標國際認知度不足。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它指出 Task 9 的核心宣傳問題，但標題仍是報章的概括，不是獨立量度。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "答案應保留「認知度低」的結論，並由 Peak 27% 等數據支持，而非照抄比喻式 headline。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可寫 *Hong Kong landmarks, including the Peak Sky Deck, are not widely recognised overseas.*"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": true,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-hong-kong-s-landmarks-still-not-on-tourist-map",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 1,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-a-survey-recently-conducted",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": null,
      "heading": "A survey recently conducted…",
      "exactPhrase": "“A survey recently conducted by the Hong Kong Tourism Working Group”",
      "normalizedPhrase": "a survey recently conducted by the hong kong tourism working group",
      "translation": "「香港旅遊工作小組最近進行了一項調查。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-hket-article-a-survey-recently-conducted",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／數據來源",
      "decision": "只用來判斷證據狀態",
      "explanation": "地標認知數據由 Hong Kong Tourism Working Group 的調查產生。",
      "usefulness": "它把表格與一般意見分開，令低認知結論具有調查基礎。",
      "rationale": "Task 9 可簡稱 *a recent tourism survey*，毋須花篇幅寫完整機構名稱；但不能把數據當成 Eduardo 個人估計。",
      "answerHandling": "需要引介時簡寫 *A recent tourism survey found that…*，重點放在 Peak 結果。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "地標認知數據由 Hong Kong Tourism Working Group 的調查產生。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它把表格與一般意見分開，令低認知結論具有調查基礎。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 9 可簡稱 *a recent tourism survey*，毋須花篇幅寫完整機構名稱；但不能把數據當成 Eduardo 個人估計。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "需要引介時簡寫 *A recent tourism survey found that…*，重點放在 Peak 結果。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-a-survey-recently-conducted",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 2,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-international-tourists-transiting-through-hong-kong-s-airport",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": null,
      "heading": "international tourists transiting through Hong Kong’s airport",
      "exactPhrase": "“international tourists transiting through Hong Kong’s airport”",
      "normalizedPhrase": "international tourists transiting through hong kong s airport",
      "translation": "「在香港機場過境的國際旅客。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-hket-article-international-tourists-transiting-through-hong-kong-s-airport",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／第一項調查人口",
      "decision": "合併寫入",
      "explanation": "表格百分比只代表在香港機場過境的國際旅客。",
      "usefulness": "它限制 27% 和其他百分比的適用範圍，防止泛稱「全世界只有 27%」認識 Peak。",
      "rationale": "若使用精確百分比，必須保留調查人口或以 *surveyed international travellers* 概括；單獨寫人口沒有說服點。",
      "answerHandling": "可寫 *Only 27% of the international travellers surveyed recognised the Peak Sky Deck.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "表格百分比只代表在香港機場過境的國際旅客。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它限制 27% 和其他百分比的適用範圍，防止泛稱「全世界只有 27%」認識 Peak。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "若使用精確百分比，必須保留調查人口或以 *surveyed international travellers* 概括；單獨寫人口沒有說服點。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可寫 *Only 27% of the international travellers surveyed recognised the Peak Sky Deck.*"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-international-tourists-transiting-through-hong-kong-s-airport",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 3,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-asked-to-identify-world-famous-landmarks",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": null,
      "heading": "asked to identify world-famous landmarks",
      "exactPhrase": "“were asked to identify world-famous landmarks”",
      "normalizedPhrase": "were asked to identify world famous landmarks",
      "translation": "「受訪者要辨認世界著名地標。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-hket-article-asked-to-identify-world-famous-landmarks",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／調查指標",
      "decision": "合併寫入",
      "explanation": "表格量度的是受訪者能否辨認地標，不是他們是否到訪或喜歡地標。",
      "usefulness": "它正確定義 27% 為 recognition percentage，不能改寫成只有 27% 想去 Peak。",
      "rationale": "指標必須與 Peak 數值合併才有完整意思；單獨解釋問卷沒有答案價值。",
      "answerHandling": "使用 *recognised*，不可寫成 *visited*, *preferred* 或 *planned to visit*。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "表格量度的是受訪者能否辨認地標，不是他們是否到訪或喜歡地標。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它正確定義 27% 為 recognition percentage，不能改寫成只有 27% 想去 Peak。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "指標必須與 Peak 數值合併才有完整意思；單獨解釋問卷沒有答案價值。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "使用 *recognised*，不可寫成 *visited*, *preferred* 或 *planned to visit*。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-asked-to-identify-world-famous-landmarks",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 4,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-hong-kong-is-still-not-on-map",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": null,
      "heading": "Hong Kong is still not on the map…",
      "exactPhrase": "“Hong Kong is still not on the map for many overseas tourists.”",
      "normalizedPhrase": "hong kong is still not on the map for many overseas tourists",
      "translation": "「對許多海外旅客而言，香港地標仍不為人熟悉。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-hket-article-hong-kong-is-still-not-on-map",
      "tasks": [
        "B"
      ],
      "type": 2,
      "evidenceType": "Task B usable content",
      "typeLabel": "2 Task 2／低國際認知結論",
      "decision": "合併寫入",
      "explanation": "文章根據調查認為香港地標在海外旅客中的認知度偏低。",
      "usefulness": "它建立拍攝音樂影片可為 Peak 和香港帶來曝光的問題基礎。",
      "rationale": "這是來源支持的概括，但最好與 Peak 的 27% 數值合併，避免只用比喻式判斷。",
      "answerHandling": "可寫 *The Peak is currently little known internationally: only 27% of the surveyed travellers recognised it.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "文章根據調查認為香港地標在海外旅客中的認知度偏低。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它建立拍攝音樂影片可為 Peak 和香港帶來曝光的問題基礎。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "這是來源支持的概括，但最好與 Peak 的 27% 數值合併，避免只用比喻式判斷。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可寫 *The Peak is currently little known internationally: only 27% of the surveyed travellers recognised it.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-hket-article-hong-kong-is-still-not-on-map",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 5,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-results-below-speak-for-themselves",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": null,
      "heading": "The results below speak for themselves.",
      "exactPhrase": "“The results below speak for themselves.”",
      "normalizedPhrase": "the results below speak for themselves",
      "translation": "「以下結果已足以說明情況。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-hket-article-results-below-speak-for-themselves",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／表格引路語",
      "decision": "只作指路",
      "explanation": "作者請讀者查看下一個表格。",
      "usefulness": "它只連接文章和視覺數據，沒有獨立解釋任何一列。",
      "rationale": "這是修辭式過渡；若沒有表格內容，它不能支持 Task 9。",
      "answerHandling": "不寫入電郵，直接引用正確調查結論。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "作者請讀者查看下一個表格。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它只連接文章和視覺數據，沒有獨立解釋任何一列。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "這是修辭式過渡；若沒有表格內容，它不能支持 Task 9。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫入電郵，直接引用正確調查結論。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-hket-article-results-below-speak-for-themselves",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 6,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-table-1-title",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": "#page-7 .economic-sheet table > caption",
      "heading": "Visual element: Table 1 title",
      "exactPhrase": "Table 1 is titled “Most recognized landmarks in major world cities”.",
      "normalizedPhrase": "table 1 is titled most recognized landmarks in major world cities",
      "translation": "表 1 題為「主要世界城市中最廣為人認識的地標」。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-hket-article-table-1-title",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／表格範圍",
      "decision": "只作指路",
      "explanation": "表格比較不同城市地標的認知情況。",
      "usefulness": "它說明四列屬跨城市比較，不是單一 Peak 宣傳數據。",
      "rationale": "標題不提供百分比或媒體來源；實際說服力來自各列比較。",
      "answerHandling": "不複述表格標題，只選用與 Peak 低認知及媒體曝光有關的結果。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "表格比較不同城市地標的認知情況。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它說明四列屬跨城市比較，不是單一 Peak 宣傳數據。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "標題不提供百分比或媒體來源；實際說服力來自各列比較。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不複述表格標題，只選用與 Peak 低認知及媒體曝光有關的結果。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-hket-article-table-1-title",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 7,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-table-1-column-owners",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": "#page-7 .economic-sheet table > thead",
      "heading": "Visual element: Table 1 column owners",
      "exactPhrase": "The columns identify the landmark, city, country, percentage of respondents who recognised it, and where respondents recognised it from.",
      "normalizedPhrase": "the columns identify the landmark city country percentage of respondents who recognised it and where respondents recognised it from",
      "translation": "各欄分別標示地標、城市、國家、能辨認該地標的受訪者百分比，以及他們從哪種媒體認識地標。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-hket-article-table-1-column-owners",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／表格數值歸屬",
      "decision": "只作指路",
      "explanation": "每個百分比和媒體來源都只屬同一列的指定地標。",
      "usefulness": "它防止把 98% 配給 Peak，或把 tourist brochures 配給 Statue of Liberty。",
      "rationale": "欄名是讀表規則，不是可直接寫入的旅遊效益。",
      "answerHandling": "保持行列擁有者正確；只在必要時用完整的「地標＋百分比＋認識來源」關係。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "每個百分比和媒體來源都只屬同一列的指定地標。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它防止把 98% 配給 Peak，或把 tourist brochures 配給 Statue of Liberty。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "欄名是讀表規則，不是可直接寫入的旅遊效益。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "保持行列擁有者正確；只在必要時用完整的「地標＋百分比＋認識來源」關係。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-hket-article-table-1-column-owners",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 8,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-statue-of-liberty-recognition-row",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": "#page-7 .economic-sheet table > tbody > tr:nth-child(1)",
      "heading": "Visual element: Statue of Liberty recognition row",
      "exactPhrase": "The Statue of Liberty in New York, USA, was recognised by 98% of respondents, who knew it from TV, movies and music videos.",
      "normalizedPhrase": "the statue of liberty in new york usa was recognised by 98 of respondents who knew it from tv movies and music videos",
      "translation": "美國紐約自由神像獲 98% 受訪者辨認；他們從電視、電影和音樂影片認識它。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-hket-article-statue-of-liberty-recognition-row",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／媒體曝光對照證據",
      "decision": "只保留結論",
      "explanation": "自由神像認知度極高，而且受訪者把認識來源連到視聽媒體。",
      "usefulness": "它支持「在音樂影片中出現可提升地標國際認知」的說服推論。",
      "rationale": "Task 9 不需完整重抄 New York、USA 和 98% 才能提出效益；但要保留媒體曝光與高認知的核心關係。",
      "answerHandling": "可壓縮為 *Famous landmarks shown in television, films and music videos are widely recognised worldwide.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "自由神像認知度極高，而且受訪者把認識來源連到視聽媒體。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它支持「在音樂影片中出現可提升地標國際認知」的說服推論。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 9 不需完整重抄 New York、USA 和 98% 才能提出效益；但要保留媒體曝光與高認知的核心關係。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可壓縮為 *Famous landmarks shown in television, films and music videos are widely recognised worldwide.*"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": true,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-statue-of-liberty-recognition-row",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 9,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-great-wall-recognition-row",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": "#page-7 .economic-sheet table > tbody > tr:nth-child(2)",
      "heading": "Visual element: Great Wall recognition row",
      "exactPhrase": "The Great Wall of China in Beijing, China, was recognised by 94% of respondents, who knew it from TV, movies and music videos.",
      "normalizedPhrase": "the great wall of china in beijing china was recognised by 94 of respondents who knew it from tv movies and music videos",
      "translation": "中國北京萬里長城獲 94% 受訪者辨認；認識來源同樣是電視、電影和音樂影片。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-hket-article-great-wall-recognition-row",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／第二項媒體曝光對照",
      "decision": "只用來判斷證據狀態",
      "explanation": "另一個高認知地標也與視聽媒體曝光相連。",
      "usefulness": "它獨立印證 Statue of Liberty 一列的 pattern，避免只憑單一例子推論。",
      "rationale": "兩列支持同一結論；在有限篇幅逐一列出 98% 和 94% 並非必要，第二列主要加強證據狀態。",
      "answerHandling": "不必另列 Great Wall 數字；保留「TV、movies and music videos 令地標廣為人知」的概括。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "另一個高認知地標也與視聽媒體曝光相連。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它獨立印證 Statue of Liberty 一列的 pattern，避免只憑單一例子推論。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "兩列支持同一結論；在有限篇幅逐一列出 98% 和 94% 並非必要，第二列主要加強證據狀態。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不必另列 Great Wall 數字；保留「TV、movies and music videos 令地標廣為人知」的概括。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-great-wall-recognition-row",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 10,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-clock-tower-recognition-row",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": "#page-7 .economic-sheet table > tbody > tr:nth-child(3)",
      "heading": "Visual element: Clock Tower recognition row",
      "exactPhrase": "Tsim Sha Tsui Clock Tower in Hong Kong, China, was recognised by 31% of respondents, who knew it from tourist brochures.",
      "normalizedPhrase": "tsim sha tsui clock tower in hong kong china was recognised by 31 of respondents who knew it from tourist brochures",
      "translation": "中國香港尖沙咀鐘樓獲 31% 受訪者辨認；他們從旅遊小冊子認識它。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-hket-article-clock-tower-recognition-row",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／香港低認知對照",
      "decision": "只用來判斷證據狀態",
      "explanation": "另一香港地標的認知度也遠低於兩個由視聽媒體廣泛曝光的地標。",
      "usefulness": "它支持問題不只限於 Peak，而是香港地標整體國際曝光不足。",
      "rationale": "Task 9 可以用 Peak 的 27% 直接回答場地問題；再寫 31% 會增加比較細節而不新增官方內容點。",
      "answerHandling": "不必列出 Clock Tower；以它加強「Hong Kong landmarks are little known」的證據狀態。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "另一香港地標的認知度也遠低於兩個由視聽媒體廣泛曝光的地標。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它支持問題不只限於 Peak，而是香港地標整體國際曝光不足。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 9 可以用 Peak 的 27% 直接回答場地問題；再寫 31% 會增加比較細節而不新增官方內容點。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不必列出 Clock Tower；以它加強「Hong Kong landmarks are little known」的證據狀態。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-clock-tower-recognition-row",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 11,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-peak-sky-deck-recognition-row",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": "#page-7 .economic-sheet table > tbody > tr:nth-child(4)",
      "heading": "Visual element: Peak Sky Deck recognition row",
      "exactPhrase": "The Peak Sky Deck in Hong Kong, China, was recognised by 27% of respondents, who knew it from tourist brochures.",
      "normalizedPhrase": "the peak sky deck in hong kong china was recognised by 27 of respondents who knew it from tourist brochures",
      "translation": "中國香港 The Peak Sky Deck 只有 27% 受訪者能辨認；他們從旅遊小冊子認識它。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-hket-article-peak-sky-deck-recognition-row",
      "tasks": [
        "B"
      ],
      "type": 2,
      "evidenceType": "Task B usable content",
      "typeLabel": "2 Task 2／Peak 低認知直接證據",
      "decision": "合併寫入",
      "explanation": "在指定國際旅客調查中，Peak Sky Deck 的認知率只有 27%，現時認識來源是 tourist brochures。",
      "usefulness": "它精確證明場地需要更廣泛的國際曝光，並為音樂影片的潛在效益建立基線。",
      "rationale": "百分比不能脫離調查人口和 recognition 指標；也應與媒體曝光對照合併，才形成說服理由。",
      "answerHandling": "可寫 *Only 27% of the international travellers surveyed recognised the Peak, so appearing in a global music video could greatly raise its profile.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "在指定國際旅客調查中，Peak Sky Deck 的認知率只有 27%，現時認識來源是 tourist brochures。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它精確證明場地需要更廣泛的國際曝光，並為音樂影片的潛在效益建立基線。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "百分比不能脫離調查人口和 recognition 指標；也應與媒體曝光對照合併，才形成說服理由。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可寫 *Only 27% of the international travellers surveyed recognised the Peak, so appearing in a global music video could greatly raise its profile.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-hket-article-peak-sky-deck-recognition-row",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 12,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-table-1-source-credit",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": "#page-7 .economic-sheet > small:nth-of-type(1)",
      "heading": "Visual element: Table 1 source credit",
      "exactPhrase": "Table 1 credits the Hong Kong Tourism Working Group as its source.",
      "normalizedPhrase": "table 1 credits the hong kong tourism working group as its source",
      "translation": "表 1 標示資料來源為 Hong Kong Tourism Working Group。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-hket-article-table-1-source-credit",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／數據擁有者",
      "decision": "只用來判斷證據狀態",
      "explanation": "表格並非報章自行估算，而是工作小組的調查結果。",
      "usefulness": "它支持數據來源歸屬，並與 Harold Tam 的個人評論分開。",
      "rationale": "收件人需要的是清楚效益，不必閱讀完整 source credit；但分析不可把數據說成 Bubblegum 自己的研究。",
      "answerHandling": "可概括為 *a tourism survey*，毋須寫版權標記或完整機構名稱。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "表格並非報章自行估算，而是工作小組的調查結果。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它支持數據來源歸屬，並與 Harold Tam 的個人評論分開。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "收件人需要的是清楚效益，不必閱讀完整 source credit；但分析不可把數據說成 Bubblegum 自己的研究。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可概括為 *a tourism survey*，毋須寫版權標記或完整機構名稱。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-table-1-source-credit",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 13,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-spokesman-harold-tam",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": null,
      "heading": "spokesman … Harold Tam",
      "exactPhrase": "“spokesman for the Hong Kong Tourism Working Group, Harold Tam”",
      "normalizedPhrase": "spokesman for the hong kong tourism working group harold tam",
      "translation": "「香港旅遊工作小組發言人 Harold Tam。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-hket-article-spokesman-harold-tam",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／評論來源",
      "decision": "只用來判斷證據狀態",
      "explanation": "後面的「失望」和「缺少自由神像等級地標」是 Harold Tam 的評論。",
      "usefulness": "它防止把個人解讀與表格的客觀數值混為一談。",
      "rationale": "Task 9 不需要引用發言人姓名；需要保留的是由表格本身支持的低認知問題。",
      "answerHandling": "不提 Harold Tam；若使用其觀點，必須以 survey results 而非權威姓名來支撐。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "後面的「失望」和「缺少自由神像等級地標」是 Harold Tam 的評論。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它防止把個人解讀與表格的客觀數值混為一談。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 9 不需要引用發言人姓名；需要保留的是由表格本身支持的低認知問題。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不提 Harold Tam；若使用其觀點，必須以 survey results 而非權威姓名來支撐。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-spokesman-harold-tam",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 14,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-results-are-disappointing",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": null,
      "heading": "The results are disappointing.",
      "exactPhrase": "“The results are disappointing.”",
      "normalizedPhrase": "the results are disappointing",
      "translation": "「結果令人失望。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-hket-article-results-are-disappointing",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／個人評價",
      "decision": "不寫入答案",
      "explanation": "Harold Tam 對調查結果表達失望。",
      "usefulness": "它顯示業界關注低認知問題，但沒有新增數值、原因或措施。",
      "rationale": "情緒評價不如 27% 數據具說服力；寫給 Peak 時也無需稱其現況「令人失望」。",
      "answerHandling": "省略，改用中性、正面的改善機會表述。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Harold Tam 對調查結果表達失望。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它顯示業界關注低認知問題，但沒有新增數值、原因或措施。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "情緒評價不如 27% 數據具說服力；寫給 Peak 時也無需稱其現況「令人失望」。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "省略，改用中性、正面的改善機會表述。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-results-are-disappointing",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 15,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-hong-kong-does-not-have-its-own-equivalent",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": null,
      "heading": "Hong Kong does not have its own equivalent…",
      "exactPhrase": "“Hong Kong does not have its own equivalent of the Statue of Liberty.”",
      "normalizedPhrase": "hong kong does not have its own equivalent of the statue of liberty",
      "translation": "「香港沒有一個像自由神像般舉世知名的代表地標。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-hket-article-hong-kong-does-not-have-its-own-equivalent",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／低認知問題概括",
      "decision": "只保留結論",
      "explanation": "Harold Tam 認為香港欠缺國際辨識度極高的標誌性地標。",
      "usefulness": "它把各香港地標的低百分比提升為城市品牌問題。",
      "rationale": "這仍是發言人的比較性觀點，不宜當成可量度的絕對事實；可保留「香港地標國際知名度不足」的結論。",
      "answerHandling": "不必提自由神像等價物；以音樂影片可幫助 Peak 成為更廣為人知的香港地標來正面表達。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Harold Tam 認為香港欠缺國際辨識度極高的標誌性地標。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它把各香港地標的低百分比提升為城市品牌問題。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "這仍是發言人的比較性觀點，不宜當成可量度的絕對事實；可保留「香港地標國際知名度不足」的結論。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不必提自由神像等價物；以音樂影片可幫助 Peak 成為更廣為人知的香港地標來正面表達。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": true,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-hong-kong-does-not-have-its-own-equivalent",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 16,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-how-can-we-make-our-landmarks-known-around-world",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": null,
      "heading": "how can we make our landmarks known around the world?",
      "exactPhrase": "“how can we make our landmarks known around the world?”",
      "normalizedPhrase": "how can we make our landmarks known around the world",
      "translation": "「我們怎樣才能令地標在世界各地廣為人知？」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-hket-article-how-can-we-make-our-landmarks-known-around-world",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／改善準則",
      "decision": "只作指路",
      "explanation": "Harold Tam 把核心問題定為提升國際知名度。",
      "usefulness": "它引導把 Bubblegum 的全球地標音樂影片視為一個切合問題的宣傳方法。",
      "rationale": "問句只提出目標，沒有自行證明影片效果；下一步須用媒體認知表格和歌曲概念回答。",
      "answerHandling": "不保留問句形式；寫成影片可把 Peak 展示給國際觀眾並提升 recognition。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Harold Tam 把核心問題定為提升國際知名度。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它引導把 Bubblegum 的全球地標音樂影片視為一個切合問題的宣傳方法。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "問句只提出目標，沒有自行證明影片效果；下一步須用媒體認知表格和歌曲概念回答。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不保留問句形式；寫成影片可把 Peak 展示給國際觀眾並提升 recognition。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-hket-article-how-can-we-make-our-landmarks-known-around-world",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 17,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-why-is-it-so-important",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": null,
      "heading": "why is it so important…",
      "exactPhrase": "“And why is it so important to have a world-famous landmark?”",
      "normalizedPhrase": "and why is it so important to have a world famous landmark",
      "translation": "「為甚麼擁有世界知名地標如此重要？」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-hket-article-why-is-it-so-important",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／第二項調查引路",
      "decision": "只作指路",
      "explanation": "文章由 recognition 問題轉向旅遊效益。",
      "usefulness": "它指向下一項關於 USA／Europe 旅客最享受活動的調查。",
      "rationale": "問句沒有答案內容；需要用 pie chart 的 “visiting landmarks” 最大切片回答。",
      "answerHandling": "不寫修辭問句，直接說明旅客最喜歡參觀地標，因此提高 Peak 知名度可吸引旅客。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "文章由 recognition 問題轉向旅遊效益。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它指向下一項關於 USA／Europe 旅客最享受活動的調查。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "問句沒有答案內容；需要用 pie chart 的 “visiting landmarks” 最大切片回答。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫修辭問句，直接說明旅客最喜歡參觀地標，因此提高 Peak 知名度可吸引旅客。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-hket-article-why-is-it-so-important",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 18,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-another-recent-survey-thousands-of-people",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": null,
      "heading": "Another recent survey … thousands of people",
      "exactPhrase": "“Another recent survey, which questioned thousands of people”",
      "normalizedPhrase": "another recent survey which questioned thousands of people",
      "translation": "「另一項近期調查訪問了數以千計的人。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-hket-article-another-recent-survey-thousands-of-people",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／第二項調查規模",
      "decision": "只用來判斷證據狀態",
      "explanation": "圓形圖來自另一項有大量受訪者的調查。",
      "usefulness": "它顯示結果並非單一個案，但沒有提供精確 sample size。",
      "rationale": "不能把 “thousands” 改成一個具體數字；Task 9 也不需寫樣本規模才能表達旅客偏好。",
      "answerHandling": "可簡稱 *another survey*，不可發明受訪人數。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "圓形圖來自另一項有大量受訪者的調查。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它顯示結果並非單一個案，但沒有提供精確 sample size。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "不能把 “thousands” 改成一個具體數字；Task 9 也不需寫樣本規模才能表達旅客偏好。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可簡稱 *another survey*，不可發明受訪人數。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-another-recent-survey-thousands-of-people",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 19,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-from-usa-and-europe",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": null,
      "heading": "from the USA and Europe",
      "exactPhrase": "“from the USA and Europe”",
      "normalizedPhrase": "from the usa and europe",
      "translation": "「來自美國和歐洲。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-hket-article-from-usa-and-europe",
      "tasks": [
        "B"
      ],
      "type": 2,
      "evidenceType": "Task B usable content",
      "typeLabel": "2 Task 2／第二項調查人口",
      "decision": "合併寫入",
      "explanation": "圓形圖只反映 USA 和 Europe 受訪者的旅遊喜好。",
      "usefulness": "它限定可說「吸引更多美國及歐洲旅客」，不能擴大為所有國家旅客。",
      "rationale": "地區範圍必須與 visiting-landmarks 結論合併才完整；單獨寫地區沒有說服作用。",
      "answerHandling": "可寫 *Travellers from the USA and Europe particularly enjoy visiting landmarks.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "圓形圖只反映 USA 和 Europe 受訪者的旅遊喜好。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它限定可說「吸引更多美國及歐洲旅客」，不能擴大為所有國家旅客。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "地區範圍必須與 visiting-landmarks 結論合併才完整；單獨寫地區沒有說服作用。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可寫 *Travellers from the USA and Europe particularly enjoy visiting landmarks.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-hket-article-from-usa-and-europe",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 20,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-recently-bought-airline-tickets",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": null,
      "heading": "recently bought airline tickets…",
      "exactPhrase": "“who had recently bought airline tickets to a foreign country”",
      "normalizedPhrase": "who had recently bought airline tickets to a foreign country",
      "translation": "「他們最近購買了前往外國的機票。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-hket-article-recently-bought-airline-tickets",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／第二項調查資格",
      "decision": "只用來判斷證據狀態",
      "explanation": "受訪者是近期有實際外遊計劃的人，而非一般人口。",
      "usefulness": "它令 their preferences 對旅遊推廣較有關聯，也限制調查人口。",
      "rationale": "電郵不需逐字交代購票資格；但不可把結果泛稱為所有 USA／Europe 居民的共同喜好。",
      "answerHandling": "以 *prospective travellers from the USA and Europe* 或 *surveyed travellers* 簡潔保持範圍。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "受訪者是近期有實際外遊計劃的人，而非一般人口。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它令 their preferences 對旅遊推廣較有關聯，也限制調查人口。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "電郵不需逐字交代購票資格；但不可把結果泛稱為所有 USA／Europe 居民的共同喜好。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "以 *prospective travellers from the USA and Europe* 或 *surveyed travellers* 簡潔保持範圍。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-recently-bought-airline-tickets",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 21,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-what-they-most-enjoyed",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": null,
      "heading": "what they most enjoyed…",
      "exactPhrase": "“showed what they most enjoyed about visiting another country”",
      "normalizedPhrase": "showed what they most enjoyed about visiting another country",
      "translation": "「調查顯示他們到外國旅遊時最享受甚麼活動。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-hket-article-what-they-most-enjoyed",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／第二項調查指標",
      "decision": "合併寫入",
      "explanation": "圓形圖量度旅客最享受的活動，不是消費額、到訪次數或未來預約。",
      "usefulness": "它限定 “visiting landmarks” 最大切片的意思。",
      "rationale": "指標須與地區人口和最大切片合併；單獨寫調查問題不能證明香港效益。",
      "answerHandling": "寫成 *A survey found that visiting landmarks was the activity these travellers enjoyed most.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "圓形圖量度旅客最享受的活動，不是消費額、到訪次數或未來預約。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它限定 “visiting landmarks” 最大切片的意思。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "指標須與地區人口和最大切片合併；單獨寫調查問題不能證明香港效益。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫成 *A survey found that visiting landmarks was the activity these travellers enjoyed most.*"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-what-they-most-enjoyed",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 22,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-figure-1-title-and-population",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": "#page-7 .landmark-chart > figcaption",
      "heading": "Visual element: Figure 1 title and population",
      "exactPhrase": "Figure 1 is titled “Activities most enjoyed by tourists from USA and Europe visiting foreign countries”.",
      "normalizedPhrase": "figure 1 is titled activities most enjoyed by tourists from usa and europe visiting foreign countries",
      "translation": "圖 1 題為「美國及歐洲旅客到外國旅遊時最享受的活動」。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-hket-article-figure-1-title-and-population",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／圓形圖範圍",
      "decision": "只作指路",
      "explanation": "圖表把 USA／Europe 旅客和 foreign-country travel 設為完整範圍。",
      "usefulness": "它防止把最大切片誤說成香港居民的日常喜好。",
      "rationale": "圖題只界定範圍；答案內容由類別和切片比較提供。",
      "answerHandling": "不引用圖號或完整標題，保留 *tourists from the USA and Europe* 的必要範圍。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "圖表把 USA／Europe 旅客和 foreign-country travel 設為完整範圍。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它防止把最大切片誤說成香港居民的日常喜好。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "圖題只界定範圍；答案內容由類別和切片比較提供。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不引用圖號或完整標題，保留 *tourists from the USA and Europe* 的必要範圍。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-hket-article-figure-1-title-and-population",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 23,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-visiting-landmarks-is-largest",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": "#page-7 .landmark-chart svg > path:nth-of-type(1)",
      "heading": "Visual element: visiting landmarks is largest",
      "exactPhrase": "The “Visiting landmarks” slice is visibly the largest of the three categories.",
      "normalizedPhrase": "the visiting landmarks slice is visibly the largest of the three categories",
      "translation": "「參觀地標」在三個類別中明顯佔最大的扇形。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-hket-article-visiting-landmarks-is-largest",
      "tasks": [
        "B"
      ],
      "type": 2,
      "evidenceType": "Task B usable content",
      "typeLabel": "2 Task 2／旅客偏好直接證據",
      "decision": "合併寫入",
      "explanation": "在該調查中，參觀地標是 USA／Europe 外遊者最享受的活動。",
      "usefulness": "它支持提高 Peak 國際知名度有望吸引更多這些地區的旅客來港。",
      "rationale": "視覺只支持相對排名，沒有印出百分比；須與調查人口和指標合併，不能發明數值或保證實際增長。",
      "answerHandling": "可寫 *As visiting landmarks is their most enjoyed activity, greater exposure could encourage more American and European tourists to visit Hong Kong.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "在該調查中，參觀地標是 USA／Europe 外遊者最享受的活動。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它支持提高 Peak 國際知名度有望吸引更多這些地區的旅客來港。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "視覺只支持相對排名，沒有印出百分比；須與調查人口和指標合併，不能發明數值或保證實際增長。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可寫 *As visiting landmarks is their most enjoyed activity, greater exposure could encourage more American and European tourists to visit Hong Kong.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-hket-article-visiting-landmarks-is-largest",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 24,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-shopping-is-middle-sized",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": "#page-7 .landmark-chart svg > path:nth-of-type(2)",
      "heading": "Visual element: shopping is middle-sized",
      "exactPhrase": "The “Shopping” slice is smaller than “Visiting landmarks” but larger than “Relaxing”.",
      "normalizedPhrase": "the shopping slice is smaller than visiting landmarks but larger than relaxing",
      "translation": "「購物」扇形小於「參觀地標」，但大於「休閒」。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-hket-article-shopping-is-middle-sized",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／視覺排序支持",
      "decision": "只用來判斷證據狀態",
      "explanation": "Shopping 在三項活動中位列中間。",
      "usefulness": "它幫助確認 visiting landmarks 確實是最大類別，而非因標籤錯配造成誤讀。",
      "rationale": "Task 9 不需要討論 shopping；寫入會偏離 Peak 地標效益。",
      "answerHandling": "不提購物，只保留由整圖支持的最大類別結論。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Shopping 在三項活動中位列中間。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它幫助確認 visiting landmarks 確實是最大類別，而非因標籤錯配造成誤讀。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 9 不需要討論 shopping；寫入會偏離 Peak 地標效益。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不提購物，只保留由整圖支持的最大類別結論。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-shopping-is-middle-sized",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 25,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-relaxing-is-smallest",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": "#page-7 .landmark-chart svg > path:nth-of-type(3)",
      "heading": "Visual element: relaxing is smallest",
      "exactPhrase": "The “Relaxing” slice is the smallest of the three categories.",
      "normalizedPhrase": "the relaxing slice is the smallest of the three categories",
      "translation": "「休閒」是三個類別中最小的扇形。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-hket-article-relaxing-is-smallest",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／視覺排序支持",
      "decision": "只用來判斷證據狀態",
      "explanation": "Relaxing 在該圖中佔最小相對份額。",
      "usefulness": "它完成三類切片的視覺對照，進一步確認 landmark slice 最大。",
      "rationale": "Relaxing 對拍攝請求沒有獨立貢獻；它只支援正確讀圖。",
      "answerHandling": "完全不寫，避免把電郵變成完整圖表報告。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Relaxing 在該圖中佔最小相對份額。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它完成三類切片的視覺對照，進一步確認 landmark slice 最大。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Relaxing 對拍攝請求沒有獨立貢獻；它只支援正確讀圖。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全不寫，避免把電郵變成完整圖表報告。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-relaxing-is-smallest",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 26,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-figure-1-has-no-printed-percentages",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": "#page-7 .landmark-chart > svg",
      "heading": "Visual element: Figure 1 has no printed percentages",
      "exactPhrase": "No numeric percentages or exact values are printed inside or beside the pie slices.",
      "normalizedPhrase": "no numeric percentages or exact values are printed inside or beside the pie slices",
      "translation": "圓形圖的扇形內外均沒有印上百分比或精確數值。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-hket-article-figure-1-has-no-printed-percentages",
      "tasks": [
        "B"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／精確數值缺失",
      "decision": "不寫入答案",
      "explanation": "圖表只容許比較大小，不能可靠讀出精確百分比。",
      "usefulness": "它禁止把目測面積換成自創數字。",
      "rationale": "「沒有百分比」是分析限制，不是要告訴 Anca 的旅遊事實；答案只需使用有證據的相對排名。",
      "answerHandling": "不提缺值，也不寫任何估算百分比；使用 *the largest share* 或 *most enjoyed*。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "圖表只容許比較大小，不能可靠讀出精確百分比。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它禁止把目測面積換成自創數字。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "「沒有百分比」是分析限制，不是要告訴 Anca 的旅遊事實；答案只需使用有證據的相對排名。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不提缺值，也不寫任何估算百分比；使用 *the largest share* 或 *most enjoyed*。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-hket-article-figure-1-has-no-printed-percentages",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 27,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-hket-article-figure-1-source-credit",
      "sourceId": "hket-article",
      "printedPage": 7,
      "readerPage": 7,
      "sectionSelector": "#page-7 .bubble-newspaper",
      "scopeSelector": "#page-7 .bubble-newspaper",
      "targetSelector": "#page-7 .economic-sheet > small:nth-of-type(2)",
      "heading": "Visual element: Figure 1 source credit",
      "exactPhrase": "Figure 1 credits the Hong Kong Tourism Working Group as its source.",
      "normalizedPhrase": "figure 1 credits the hong kong tourism working group as its source",
      "translation": "圖 1 標示資料來源為 Hong Kong Tourism Working Group。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-hket-article-figure-1-source-credit",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／圖表數據擁有者",
      "decision": "只用來判斷證據狀態",
      "explanation": "圓形圖與第一項調查同由該工作小組提供。",
      "usefulness": "它確立圖表不是 Malcolm 或 Bubblegum 的主觀宣傳材料。",
      "rationale": "來源信用控制可靠性和歸屬，但完整機構名稱不屬官方必寫內容。",
      "answerHandling": "可簡稱 *a tourism survey*，不寫版權符號或圖號。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "圓形圖與第一項調查同由該工作小組提供。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它確立圖表不是 Malcolm 或 Bubblegum 的主觀宣傳材料。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "來源信用控制可靠性和歸屬，但完整機構名稱不屬官方必寫內容。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可簡稱 *a tourism survey*，不寫版權符號或圖號。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-hket-article-figure-1-source-credit",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 4,
      "sourceUnitOrder": 28,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-equipment-email-equipment-email-frame",
      "sourceId": "equipment-email",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .bubble-gossip > .email-window",
      "targetSelector": "#page-9 .bubble-gossip > .email-window",
      "heading": "Visual element: equipment email frame",
      "exactPhrase": "The document is an email from Eduardo de Luca to Malcolm Parker containing a screenshot of the video-shoot equipment list.",
      "normalizedPhrase": "the document is an email from eduardo de luca to malcolm parker containing a screenshot of the video shoot equipment list",
      "translation": "文件是 Eduardo de Luca 寄給 Malcolm Parker 的電郵，內含音樂影片拍攝器材清單截圖。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-equipment-email-equipment-email-frame",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／器材資料來源",
      "decision": "只作指路",
      "explanation": "設備名稱和重量由音樂影片導演 Eduardo 提供。",
      "usefulness": "它確立表格的專業來源及其與 Task 9 拍攝的關係。",
      "rationale": "電郵框架本身不是 reassurance；有用內容是表格各列與 40 kg 閾值比較後的結果。",
      "answerHandling": "不提 screenshot 或內部寄件過程，直接列出兩件 heavy items。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "設備名稱和重量由音樂影片導演 Eduardo 提供。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它確立表格的專業來源及其與 Task 9 拍攝的關係。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "電郵框架本身不是 reassurance；有用內容是表格各列與 40 kg 閾值比較後的結果。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不提 screenshot 或內部寄件過程，直接列出兩件 heavy items。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-equipment-email-equipment-email-frame",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 7,
      "sourceUnitOrder": 0,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-equipment-email-hi-malcolm",
      "sourceId": "equipment-email",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .bubble-gossip > .email-window",
      "targetSelector": null,
      "heading": "Hi Malcolm",
      "exactPhrase": "“Hi Malcolm”",
      "normalizedPhrase": "hi malcolm",
      "translation": "「Malcolm，你好。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-equipment-email-hi-malcolm",
      "tasks": [
        "B"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／內部問候",
      "decision": "不寫入答案",
      "explanation": "Eduardo 以非正式稱呼開始內部電郵。",
      "usefulness": "它只反映同事關係，沒有器材資料。",
      "rationale": "Task 9 收件人是 Ms Ma，不能沿用 *Hi Malcolm*；刪去後所有表格證據完整。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Eduardo 以非正式稱呼開始內部電郵。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它只反映同事關係，沒有器材資料。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 9 收件人是 Ms Ma，不能沿用 *Hi Malcolm*；刪去後所有表格證據完整。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-equipment-email-hi-malcolm",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 7,
      "sourceUnitOrder": 1,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-equipment-email-equipment-list-for-video-shoot",
      "sourceId": "equipment-email",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .bubble-gossip > .email-window",
      "targetSelector": null,
      "heading": "equipment list for the video shoot",
      "exactPhrase": "“Here’s the screenshot of the equipment list for the video shoot”",
      "normalizedPhrase": "here s the screenshot of the equipment list for the video shoot",
      "translation": "「這是音樂影片拍攝器材清單的截圖。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-equipment-email-equipment-list-for-video-shoot",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／表格範圍",
      "decision": "只作指路",
      "explanation": "下方七列全部屬這次 video shoot 的設備。",
      "usefulness": "它把重量表與 Peak 拍攝問題連接，而非一般公司資產清單。",
      "rationale": "句子不提供任何重量或 heavy selection；答案要呈現篩選結果。",
      "answerHandling": "不寫 *Here is a screenshot*，直接說明 heavy equipment。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "下方七列全部屬這次 video shoot 的設備。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它把重量表與 Peak 拍攝問題連接，而非一般公司資產清單。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "句子不提供任何重量或 heavy selection；答案要呈現篩選結果。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫 *Here is a screenshot*，直接說明 heavy equipment。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-equipment-email-equipment-list-for-video-shoot",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 7,
      "sourceUnitOrder": 2,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-equipment-email-as-you-requested",
      "sourceId": "equipment-email",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .bubble-gossip > .email-window",
      "targetSelector": null,
      "heading": "as you requested",
      "exactPhrase": "“as you requested”",
      "normalizedPhrase": "as you requested",
      "translation": "「按你的要求。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-equipment-email-as-you-requested",
      "tasks": [
        "B"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／內部程序確認",
      "decision": "不寫入答案",
      "explanation": "Eduardo 回應 Malcolm 較早索取重量的要求。",
      "usefulness": "它只完成內部文件流轉，沒有新設備事實。",
      "rationale": "Task 9 要回應 Anca，而不是記錄 Malcolm 和 Eduardo 的行政過程。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Eduardo 回應 Malcolm 較早索取重量的要求。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它只完成內部文件流轉，沒有新設備事實。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 9 要回應 Anca，而不是記錄 Malcolm 和 Eduardo 的行政過程。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-equipment-email-as-you-requested",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 7,
      "sourceUnitOrder": 3,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-equipment-email-equipment-table-headers",
      "sourceId": "equipment-email",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .bubble-gossip > .email-window",
      "targetSelector": "#page-9 .bubble-gossip > .email-window table > thead",
      "heading": "Visual element: equipment-table headers",
      "exactPhrase": "The two table columns are “Equipment” and “Weight (approx.)”.",
      "normalizedPhrase": "the two table columns are equipment and weight approx",
      "translation": "表格兩欄分別是「器材」和「重量（約數）」。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-equipment-email-equipment-table-headers",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／重量歸屬和精確度",
      "decision": "只作指路",
      "explanation": "每個 kg 數字只屬同列器材，而且重量為 approximate。",
      "usefulness": "它防止錯配器材和數字，也禁止把重量表達成精密測量值。",
      "rationale": "欄名是讀表規則，不是對外 reassurance；需要寫的是超過 40 kg 的 row conclusions。",
      "answerHandling": "保持正確配對；如寫數字，可用 *approximately 60 kg/45 kg*。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "每個 kg 數字只屬同列器材，而且重量為 approximate。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它防止錯配器材和數字，也禁止把重量表達成精密測量值。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "欄名是讀表規則，不是對外 reassurance；需要寫的是超過 40 kg 的 row conclusions。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "保持正確配對；如寫數字，可用 *approximately 60 kg/45 kg*。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-equipment-email-equipment-table-headers",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 7,
      "sourceUnitOrder": 4,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-equipment-email-cameras-row-6-kg",
      "sourceId": "equipment-email",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .bubble-gossip > .email-window",
      "targetSelector": "#page-9 .bubble-gossip > .email-window table > tbody > tr:nth-child(1)",
      "heading": "Visual element: cameras row — 6 kg",
      "exactPhrase": "“Cameras (x2)” have an approximate listed weight of 6 kg.",
      "normalizedPhrase": "cameras x2 have an approximate listed weight of 6 kg",
      "translation": "「攝影機（兩部）」所列約重 6 公斤。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-equipment-email-cameras-row-6-kg",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／低於重型門檻",
      "decision": "只用來判斷證據狀態",
      "explanation": "相機列的重量是 6 kg，遠低於單件超過 40 kg 的定義。",
      "usefulness": "它證明 cameras 不應列入 Anca 所問的 heavy equipment。",
      "rationale": "Task 9 只需列 heavy items；抄下所有輕型設備會偏離問題並增加篇幅。",
      "answerHandling": "不寫 cameras 或 6 kg。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "相機列的重量是 6 kg，遠低於單件超過 40 kg 的定義。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它證明 cameras 不應列入 Anca 所問的 heavy equipment。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 9 只需列 heavy items；抄下所有輕型設備會偏離問題並增加篇幅。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫 cameras 或 6 kg。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-equipment-email-cameras-row-6-kg",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 7,
      "sourceUnitOrder": 5,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-equipment-email-camera-crane-60-kg",
      "sourceId": "equipment-email",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .bubble-gossip > .email-window",
      "targetSelector": "#page-9 .bubble-gossip > .email-window table > tbody > tr:nth-child(2)",
      "heading": "Visual element: camera crane — 60 kg",
      "exactPhrase": "The camera crane has an approximate listed weight of 60 kg.",
      "normalizedPhrase": "the camera crane has an approximate listed weight of 60 kg",
      "translation": "攝影機吊臂所列約重 60 公斤。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-equipment-email-camera-crane-60-kg",
      "tasks": [
        "B"
      ],
      "type": 2,
      "evidenceType": "Task B usable content",
      "typeLabel": "2 Task 2／重型器材一",
      "decision": "合併寫入",
      "explanation": "camera crane 約重 60 kg，超過 Anca 的 individual-item 40 kg 閾值。",
      "usefulness": "它是 Task 9 必須披露的兩件 heavy equipment 之一。",
      "rationale": "應與 threshold、lights row 及 “only heavy equipment” 結論合併，才能回答選擇問題而非只抄表格。",
      "answerHandling": "寫 *The only heavy items will be a camera crane weighing approximately 60 kg…*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "camera crane 約重 60 kg，超過 Anca 的 individual-item 40 kg 閾值。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是 Task 9 必須披露的兩件 heavy equipment 之一。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "應與 threshold、lights row 及 “only heavy equipment” 結論合併，才能回答選擇問題而非只抄表格。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *The only heavy items will be a camera crane weighing approximately 60 kg…*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-equipment-email-camera-crane-60-kg",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 7,
      "sourceUnitOrder": 6,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-equipment-email-backdrops-frame-10-kg",
      "sourceId": "equipment-email",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .bubble-gossip > .email-window",
      "targetSelector": "#page-9 .bubble-gossip > .email-window table > tbody > tr:nth-child(3)",
      "heading": "Visual element: backdrops/frame — 10 kg",
      "exactPhrase": "“Cloth backdrops and frame” have an approximate listed weight of 10 kg.",
      "normalizedPhrase": "cloth backdrops and frame have an approximate listed weight of 10 kg",
      "translation": "「布景和支架」所列約重 10 公斤。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-equipment-email-backdrops-frame-10-kg",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／低於重型門檻",
      "decision": "只用來判斷證據狀態",
      "explanation": "布景和支架列為 10 kg。",
      "usefulness": "它證明該列不超過 40 kg，不屬 Anca 所定義的 heavy equipment。",
      "rationale": "回覆只需列 heavy items；保留 10 kg row 會把選擇結果變回完整清單。",
      "answerHandling": "不寫入 Task 9。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "布景和支架列為 10 kg。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它證明該列不超過 40 kg，不屬 Anca 所定義的 heavy equipment。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "回覆只需列 heavy items；保留 10 kg row 會把選擇結果變回完整清單。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫入 Task 9。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-equipment-email-backdrops-frame-10-kg",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 7,
      "sourceUnitOrder": 7,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-equipment-email-costumes-10-kg",
      "sourceId": "equipment-email",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .bubble-gossip > .email-window",
      "targetSelector": "#page-9 .bubble-gossip > .email-window table > tbody > tr:nth-child(4)",
      "heading": "Visual element: costumes — 10 kg",
      "exactPhrase": "“Costumes for band” have an approximate listed weight of 10 kg.",
      "normalizedPhrase": "costumes for band have an approximate listed weight of 10 kg",
      "translation": "「樂隊服裝」所列約重 10 公斤。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-equipment-email-costumes-10-kg",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／低於重型門檻",
      "decision": "只用來判斷證據狀態",
      "explanation": "樂隊服裝列為 10 kg。",
      "usefulness": "它讓該列在 40 kg selection test 中被排除。",
      "rationale": "它沒有獨立 Task 9 內容貢獻；列出會令收件人誤以為所有器材都屬 heavy。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "樂隊服裝列為 10 kg。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它讓該列在 40 kg selection test 中被排除。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "它沒有獨立 Task 9 內容貢獻；列出會令收件人誤以為所有器材都屬 heavy。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-equipment-email-costumes-10-kg",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 7,
      "sourceUnitOrder": 8,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-equipment-email-lights-with-stands-45-kg",
      "sourceId": "equipment-email",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .bubble-gossip > .email-window",
      "targetSelector": "#page-9 .bubble-gossip > .email-window table > tbody > tr:nth-child(5)",
      "heading": "Visual element: lights with stands — 45 kg",
      "exactPhrase": "“Lights with stands” have an approximate listed weight of 45 kg.",
      "normalizedPhrase": "lights with stands have an approximate listed weight of 45 kg",
      "translation": "「連支架的燈具」所列約重 45 公斤。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-equipment-email-lights-with-stands-45-kg",
      "tasks": [
        "B"
      ],
      "type": 2,
      "evidenceType": "Task B usable content",
      "typeLabel": "2 Task 2／重型器材二",
      "decision": "合併寫入",
      "explanation": "lights with stands 約重 45 kg，超過 40 kg 閾值。",
      "usefulness": "它是另一件必須向 Anca 披露的 heavy item。",
      "rationale": "需與 camera crane 和 selection threshold 合併，才可準確說這兩件是 “only” heavy equipment。",
      "answerHandling": "完成句子 *…and lights with stands weighing approximately 45 kg.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "lights with stands 約重 45 kg，超過 40 kg 閾值。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是另一件必須向 Anca 披露的 heavy item。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "需與 camera crane 和 selection threshold 合併，才可準確說這兩件是 “only” heavy equipment。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完成句子 *…and lights with stands weighing approximately 45 kg.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-equipment-email-lights-with-stands-45-kg",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 7,
      "sourceUnitOrder": 9,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-equipment-email-make-up-box-3-kg",
      "sourceId": "equipment-email",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .bubble-gossip > .email-window",
      "targetSelector": "#page-9 .bubble-gossip > .email-window table > tbody > tr:nth-child(6)",
      "heading": "Visual element: make-up box — 3 kg",
      "exactPhrase": "The make-up box has an approximate listed weight of 3 kg.",
      "normalizedPhrase": "the make up box has an approximate listed weight of 3 kg",
      "translation": "化妝箱所列約重 3 公斤。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-equipment-email-make-up-box-3-kg",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／低於重型門檻",
      "decision": "只用來判斷證據狀態",
      "explanation": "make-up box 是 3 kg。",
      "usefulness": "它證明該項不屬 heavy equipment。",
      "rationale": "對方沒有要求完整 inventory；保留輕型列不符合 word-efficiency test。",
      "answerHandling": "不寫入答案。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "make-up box 是 3 kg。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它證明該項不屬 heavy equipment。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "對方沒有要求完整 inventory；保留輕型列不符合 word-efficiency test。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫入答案。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-equipment-email-make-up-box-3-kg",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 7,
      "sourceUnitOrder": 10,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-equipment-email-microphone-boom-stick-4-kg",
      "sourceId": "equipment-email",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .bubble-gossip > .email-window",
      "targetSelector": "#page-9 .bubble-gossip > .email-window table > tbody > tr:nth-child(7)",
      "heading": "Visual element: microphone boom/stick — 4 kg",
      "exactPhrase": "The microphone boom and stick have an approximate listed weight of 4 kg.",
      "normalizedPhrase": "the microphone boom and stick have an approximate listed weight of 4 kg",
      "translation": "麥克風吊桿和桿件所列約重 4 公斤。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-equipment-email-microphone-boom-stick-4-kg",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／低於重型門檻",
      "decision": "只用來判斷證據狀態",
      "explanation": "microphone boom and stick 是 4 kg。",
      "usefulness": "它在門檻測試中被排除，亦不可與 45 kg lights row 錯配。",
      "rationale": "4 kg 不符合 individual-item over-40-kg 定義，沒有必要寫入 Task 9。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "microphone boom and stick 是 4 kg。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它在門檻測試中被排除，亦不可與 45 kg lights row 錯配。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "4 kg 不符合 individual-item over-40-kg 定義，沒有必要寫入 Task 9。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-equipment-email-microphone-boom-stick-4-kg",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 7,
      "sourceUnitOrder": 11,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-equipment-email-looking-forward-ciao",
      "sourceId": "equipment-email",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .bubble-gossip > .email-window",
      "targetSelector": null,
      "heading": "Looking forward… Ciao!",
      "exactPhrase": "“Looking forward to seeing you in Hong Kong. Ciao! Eduardo”",
      "normalizedPhrase": "looking forward to seeing you in hong kong ciao eduardo",
      "translation": "「期待在香港見到你。再見！Eduardo。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-equipment-email-looking-forward-ciao",
      "tasks": [
        "B"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／內部結束語",
      "decision": "不寫入答案",
      "explanation": "Eduardo 以友善、非正式語氣結束給 Malcolm 的內部電郵。",
      "usefulness": "它沒有器材或拍攝資料。",
      "rationale": "Task 9 收件人和關係不同，不能複製 *Ciao*；刪去後兩件 heavy items 仍完整。",
      "answerHandling": "完全省略，使用 Task 9 的正式 closing。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Eduardo 以友善、非正式語氣結束給 Malcolm 的內部電郵。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它沒有器材或拍攝資料。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 9 收件人和關係不同，不能複製 *Ciao*；刪去後兩件 heavy items 仍完整。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略，使用 Task 9 的正式 closing。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-equipment-email-looking-forward-ciao",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 7,
      "sourceUnitOrder": 12,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-skype-participants-and-date",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": "#page-8 .bubble-skype > h2, #page-8 .skype-window > h3",
      "heading": "Visual element: Skype participants and date",
      "exactPhrase": "The page is a Skype chat between Eduardo de Luca and Malcolm Parker, dated Monday, 13 April 2015.",
      "normalizedPhrase": "the page is a skype chat between eduardo de luca and malcolm parker dated monday 13 april 2015",
      "translation": "頁面是 Eduardo de Luca 與 Malcolm Parker 的 Skype 對話，日期為 2015 年 4 月 13 日星期一。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-skype-chat-skype-participants-and-date",
      "tasks": [
        "B",
        "C"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／講者和時間次序",
      "decision": "只用來判斷證據狀態",
      "explanation": "對話發生在 Anca 10 April 回覆之後，參與者是影片導演和 Starsky 的上司。",
      "usefulness": "它確立 later update 的時序和講者權限，亦把 Eduardo 的拍攝資料與 Malcolm 的工作決定分開。",
      "rationale": "Task 9 和 Task 10 不需寫出聊天日期或介面，但必須把這裡的更新視為後於 Anca concern 的回應。",
      "answerHandling": "不描述 Skype 框架；按講者身分採用其後的拍攝保障和 attributed counterclaims。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "對話發生在 Anca 10 April 回覆之後，參與者是影片導演和 Starsky 的上司。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它確立 later update 的時序和講者權限，亦把 Eduardo 的拍攝資料與 Malcolm 的工作決定分開。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 9 和 Task 10 不需寫出聊天日期或介面，但必須把這裡的更新視為後於 Anca concern 的回應。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不描述 Skype 框架；按講者身分採用其後的拍攝保障和 attributed counterclaims。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-skype-chat-skype-participants-and-date",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 0,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-did-starsky-get-in-touch",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "Did Starsky get in touch…",
      "exactPhrase": "“Did Starsky get in touch with the people at The Peak Sky Deck?”",
      "normalizedPhrase": "did starsky get in touch with the people at the peak sky deck",
      "translation": "「Starsky 有沒有聯絡 The Peak Sky Deck 的人？」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-did-starsky-get-in-touch",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／電郵串路線",
      "decision": "只作指路",
      "explanation": "Eduardo 詢問首次場地聯絡的進度。",
      "usefulness": "它引出下一句「已聯絡但未承諾」，本身沒有新結論。",
      "rationale": "問句不能證明是否聯絡或是否批准；直接寫入答案會變成無回應的程序問題。",
      "answerHandling": "不寫問句；採用下一句確立的未批准狀態。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Eduardo 詢問首次場地聯絡的進度。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它引出下一句「已聯絡但未承諾」，本身沒有新結論。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "問句不能證明是否聯絡或是否批准；直接寫入答案會變成無回應的程序問題。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫問句；採用下一句確立的未批准狀態。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-skype-chat-did-starsky-get-in-touch",
      "routeTo": "anca-email",
      "returnTo": "2015-data-skype-chat-did-starsky-get-in-touch",
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 1,
      "routeDestinationEvidence": null,
      "routeReason": "Return to Anca’s reply to verify the still-unresolved venue questions.",
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-they-haven-t-committed-yet",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "They haven’t committed yet.",
      "exactPhrase": "“Yeah. They haven’t committed yet.”",
      "normalizedPhrase": "yeah they haven t committed yet",
      "translation": "「有聯絡，但對方尚未承諾批准。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-they-haven-t-committed-yet",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／仍未獲批准",
      "decision": "只用來判斷證據狀態",
      "explanation": "截至 13 April，Peak 仍未答應拍攝。",
      "usefulness": "它再次確認 Task 9 必須是 persuasion/request，不能把後面的 closure 和 timing 寫成雙方已確認安排。",
      "rationale": "未承諾狀態控制 modal force，但不需要直接提醒 Anca 她「尚未承諾」。",
      "answerHandling": "使用 *we propose*, *we can* 和 *we hope you will approve*，避免 *as agreed*。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "截至 13 April，Peak 仍未答應拍攝。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它再次確認 Task 9 必須是 persuasion/request，不能把後面的 closure 和 timing 寫成雙方已確認安排。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "未承諾狀態控制 modal force，但不需要直接提醒 Anca 她「尚未承諾」。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "使用 *we propose*, *we can* 和 *we hope you will approve*，避免 *as agreed*。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-skype-chat-they-haven-t-committed-yet",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 2,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-i-would-have-thought",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "I would have thought…",
      "exactPhrase": "“Funny coz I would have thought they would have bitten our hand off.”",
      "normalizedPhrase": "funny coz i would have thought they would have bitten our hand off",
      "translation": "「真奇怪，我原以為他們會急不及待答應。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-i-would-have-thought",
      "tasks": [
        "B"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／個人反應和誇張說法",
      "decision": "不寫入答案",
      "explanation": "Eduardo 對 Peak 沒有立即答應表示驚訝。",
      "usefulness": "它只反映個人期待，沒有證明場地應該批准或會受惠。",
      "rationale": "誇張慣用語 *bitten our hand off* 不適合正式請求，亦會顯得輕視對方 concerns。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Eduardo 對 Peak 沒有立即答應表示驚訝。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它只反映個人期待，沒有證明場地應該批准或會受惠。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "誇張慣用語 *bitten our hand off* 不適合正式請求，亦會顯得輕視對方 concerns。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-skype-chat-i-would-have-thought",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 3,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-you-d-imagine-they-d-be-really-keen",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "You’d imagine they’d be really keen.",
      "exactPhrase": "“You’d imagine they’d be really keen.”",
      "normalizedPhrase": "you d imagine they d be really keen",
      "translation": "「你會以為他們應該非常有興趣。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-you-d-imagine-they-d-be-really-keen",
      "tasks": [
        "B"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／未證實推測",
      "decision": "不寫入答案",
      "explanation": "Eduardo 推測 Peak 應對拍攝感興趣。",
      "usefulness": "它顯示 Eduardo 的期待與 Anca 的保留相反，但沒有提供獨立理由。",
      "rationale": "推測不能取代調查數據和具體 benefits；寫給對方會顯得傲慢。",
      "answerHandling": "省略，以可核實效益說服。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Eduardo 推測 Peak 應對拍攝感興趣。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它顯示 Eduardo 的期待與 Anca 的保留相反，但沒有提供獨立理由。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "推測不能取代調查數據和具體 benefits；寫給對方會顯得傲慢。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "省略，以可核實效益說服。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": true,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-skype-chat-you-d-imagine-they-d-be-really-keen",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 4,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-reassure-them",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "reassure them…",
      "exactPhrase": "“we need to think about how we can reassure them that the filming won’t create too many problems for them”",
      "normalizedPhrase": "we need to think about how we can reassure them that the filming won t create too many problems for them",
      "translation": "「我們要想辦法讓對方放心，拍攝不會造成太多問題。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-reassure-them",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 9 回應目的",
      "decision": "只控制語氣／格式",
      "explanation": "Task 9 不只要宣傳效益，也要逐一消除實際 concerns。",
      "usefulness": "它把後面的 secrecy、closure、midnight timing、noise 和 equipment 組織成 reassurance 段落。",
      "rationale": "這句沒有具體措施；在回覆中說「我們要令你放心」不如直接交代保障。",
      "answerHandling": "以正面、具體句子說明每項措施，不重述內部 planning language。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Task 9 不只要宣傳效益，也要逐一消除實際 concerns。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它把後面的 secrecy、closure、midnight timing、noise 和 equipment 組織成 reassurance 段落。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "這句沒有具體措施；在回覆中說「我們要令你放心」不如直接交代保障。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "以正面、具體句子說明每項措施，不重述內部 planning language。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-skype-chat-reassure-them",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 5,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-at-statue-of-liberty-last-week",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "at the Statue of Liberty last week",
      "exactPhrase": "“when we were in New York at the Statue of Liberty last week”",
      "normalizedPhrase": "when we were in new york at the statue of liberty last week",
      "translation": "「上星期我們在紐約自由神像時。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-at-statue-of-liberty-last-week",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／外地保安前例",
      "decision": "只用來判斷證據狀態",
      "explanation": "Eduardo 用上星期紐約拍攝的經驗引出歌迷聚集風險。",
      "usefulness": "它解釋為何香港需要保密，但並不代表香港已發生同樣情況。",
      "rationale": "Task 9 要提供香港措施，不需敘述外地事件；前例只支持 secrecy 的必要性。",
      "answerHandling": "不提 New York，直接保證香港地點不公開。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Eduardo 用上星期紐約拍攝的經驗引出歌迷聚集風險。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它解釋為何香港需要保密，但並不代表香港已發生同樣情況。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 9 要提供香港措施，不需敘述外地事件；前例只支持 secrecy 的必要性。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不提 New York，直接保證香港地點不公開。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-skype-chat-at-statue-of-liberty-last-week",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 6,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-100-extra-security-guards",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "100 extra security guards",
      "exactPhrase": "“We had to hire 100 extra security guards.”",
      "normalizedPhrase": "we had to hire 100 extra security guards",
      "translation": "「我們當時要額外聘請 100 名保安。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-100-extra-security-guards",
      "tasks": [
        "B"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／外地高風險數字",
      "decision": "不寫入答案",
      "explanation": "New York 前例使用了 100 名額外保安。",
      "usefulness": "它只量化外地問題的嚴重程度，並非香港人手計劃。",
      "rationale": "把 100 寫入 Task 9 會錯誤暗示香港也需要或已安排同樣人數，與保密、無歌迷的香港方案相反。",
      "answerHandling": "完全省略這個數字。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "New York 前例使用了 100 名額外保安。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它只量化外地問題的嚴重程度，並非香港人手計劃。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "把 100 寫入 Task 9 會錯誤暗示香港也需要或已安排同樣人數，與保密、無歌迷的香港方案相反。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略這個數字。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-skype-chat-100-extra-security-guards",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 7,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-all-these-fans-turning-up",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "all these … fans turning up",
      "exactPhrase": "“Because we had all these crazy fans turning up.”",
      "normalizedPhrase": "because we had all these crazy fans turning up",
      "translation": "「因為當時有大批歌迷到場。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-all-these-fans-turning-up",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／保安問題原因",
      "decision": "只保留結論",
      "explanation": "New York 額外保安的原因是大量歌迷得知拍攝地點後出現。",
      "usefulness": "它建立「公開地點會引來歌迷」的風險鏈，支持香港採取保密措施。",
      "rationale": "“crazy fans” 帶貶義且是 New York 過程；Task 9 只需保留香港方案的結論——地點保密，所以不會有歌迷聚集。",
      "answerHandling": "不寫外地歌迷故事，改寫為 *As the location will remain secret, no fans will gather there.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "New York 額外保安的原因是大量歌迷得知拍攝地點後出現。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它建立「公開地點會引來歌迷」的風險鏈，支持香港採取保密措施。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "“crazy fans” 帶貶義且是 New York 過程；Task 9 只需保留香港方案的結論——地點保密，所以不會有歌迷聚集。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫外地歌迷故事，改寫為 *As the location will remain secret, no fans will gather there.*"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": true,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-skype-chat-all-these-fans-turning-up",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 8,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-is-that-road",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "Is that the road…",
      "exactPhrase": "“Is that the road we want to go down in Hong Kong?”",
      "normalizedPhrase": "is that the road we want to go down in hong kong",
      "translation": "「我們想在香港重蹈覆轍嗎？」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-is-that-road",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／修辭式選擇問題",
      "decision": "只作指路",
      "explanation": "Eduardo 以修辭問題表示香港不應採用會引來大批歌迷的做法。",
      "usefulness": "它引出 Malcolm 的明確否定和香港保密方案。",
      "rationale": "問句本身沒有正式決定；答案由下一個 speaker turn 提供。",
      "answerHandling": "不保留修辭問題，直接採用香港的最後措施。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Eduardo 以修辭問題表示香港不應採用會引來大批歌迷的做法。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它引出 Malcolm 的明確否定和香港保密方案。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "問句本身沒有正式決定；答案由下一個 speaker turn 提供。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不保留修辭問題，直接採用香港的最後措施。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-skype-chat-is-that-road",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 9,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-not-in-hong-kong",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "Not in Hong Kong.",
      "exactPhrase": "“I wouldn’t have thought so. Not in Hong Kong.”",
      "normalizedPhrase": "i wouldn t have thought so not in hong kong",
      "translation": "「我不認為應該這樣；香港不會採取同一做法。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-not-in-hong-kong",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／負面決定",
      "decision": "只用來判斷證據狀態",
      "explanation": "Malcolm 拒絕在香港重演 New York 的公開／高保安情況。",
      "usefulness": "它正式把香港方案與 New York 前例分開，防止把 100 guards 等舊數據移植過來。",
      "rationale": "否定句控制後續方案狀態；對 Anca 有用的是正面 secrecy measure，而非內部比較。",
      "answerHandling": "不提拒絕過程，直接寫地點將完全保密。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Malcolm 拒絕在香港重演 New York 的公開／高保安情況。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它正式把香港方案與 New York 前例分開，防止把 100 guards 等舊數據移植過來。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "否定句控制後續方案狀態；對 Anca 有用的是正面 secrecy measure，而非內部比較。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不提拒絕過程，直接寫地點將完全保密。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-skype-chat-not-in-hong-kong",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 10,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-it-ll-all-be-very-secret",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "It’ll all be very secret",
      "exactPhrase": "“It’ll all be very secret”",
      "normalizedPhrase": "it ll all be very secret",
      "translation": "「整個拍攝安排會嚴格保密。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-it-ll-all-be-very-secret",
      "tasks": [
        "B"
      ],
      "type": 2,
      "evidenceType": "Task B usable content",
      "typeLabel": "2 Task 2／保安保障",
      "decision": "合併寫入",
      "explanation": "香港拍攝地點和安排不會公開。",
      "usefulness": "它直接回答 Anca 的 security concern，並支撐「不會有歌迷到場」。",
      "rationale": "“secret” 需與只有內部人知情及禁止社交媒體發帖的措施合併，才形成具體可信的 reassurance。",
      "answerHandling": "可寫 *The filming location will be kept strictly confidential, so no fans will know where to gather.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "香港拍攝地點和安排不會公開。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它直接回答 Anca 的 security concern，並支撐「不會有歌迷到場」。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "“secret” 需與只有內部人知情及禁止社交媒體發帖的措施合併，才形成具體可信的 reassurance。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可寫 *The filming location will be kept strictly confidential, so no fans will know where to gather.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-skype-chat-it-ll-all-be-very-secret",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 11,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-no-one-will-know-apart-from-us",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "no one will know … apart from us",
      "exactPhrase": "“no one will know about the location apart from us”",
      "normalizedPhrase": "no one will know about the location apart from us",
      "translation": "「除我們以外，不會有人知道拍攝地點。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-no-one-will-know-apart-from-us",
      "tasks": [
        "B"
      ],
      "type": 2,
      "evidenceType": "Task B usable content",
      "typeLabel": "2 Task 2／保密範圍",
      "decision": "合併寫入",
      "explanation": "地點資訊只在內部人員之間流通。",
      "usefulness": "它把籠統 “secret” 具體化，支持無歌迷和較低保安風險的結論。",
      "rationale": "單獨寫 “apart from us” 未說明執行方法；與 no posts 和 no fans 合併更完整。",
      "answerHandling": "可壓縮為 *Only the production team will know the location.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "地點資訊只在內部人員之間流通。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它把籠統 “secret” 具體化，支持無歌迷和較低保安風險的結論。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "單獨寫 “apart from us” 未說明執行方法；與 no posts 和 no fans 合併更完整。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可壓縮為 *Only the production team will know the location.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-skype-chat-no-one-will-know-apart-from-us",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 12,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-no-tweets-no-facebook",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "no tweets, no Facebook…",
      "exactPhrase": "“So no tweets, no Facebook from anybody.”",
      "normalizedPhrase": "so no tweets no facebook from anybody",
      "translation": "「任何人都不得在 Twitter 或 Facebook 公開消息。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-no-tweets-no-facebook",
      "tasks": [
        "B"
      ],
      "type": 2,
      "evidenceType": "Task B usable content",
      "typeLabel": "2 Task 2／保密措施",
      "decision": "合併寫入",
      "explanation": "所有人都不能透過社交平台洩露拍攝資訊。",
      "usefulness": "它提供可執行的 secrecy method，使「不會有歌迷到場」不只是空泛承諾。",
      "rationale": "社交媒體限制與秘密地點和 no fans 屬同一保安鏈；拆開逐句寫會冗長。",
      "answerHandling": "可寫 *No one will post the location on social media, so fans will not come to the venue.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "所有人都不能透過社交平台洩露拍攝資訊。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它提供可執行的 secrecy method，使「不會有歌迷到場」不只是空泛承諾。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "社交媒體限制與秘密地點和 no fans 屬同一保安鏈；拆開逐句寫會冗長。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可寫 *No one will post the location on social media, so fans will not come to the venue.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-skype-chat-no-tweets-no-facebook",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 13,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-need-to-close-peak-sky-deck",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "need to close The Peak Sky Deck…",
      "exactPhrase": "“I guess you’ll need to close The Peak Sky Deck while you film though.”",
      "normalizedPhrase": "i guess you ll need to close the peak sky deck while you film though",
      "translation": "「我想拍攝期間需要關閉 The Peak Sky Deck。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-need-to-close-peak-sky-deck",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／暫定營運措施",
      "decision": "只用來判斷證據狀態",
      "explanation": "Malcolm 以 *I guess* 暫時提出拍攝時關閉場地。",
      "usefulness": "它引出 Eduardo 下一句更明確的「關閉整幢大樓」。",
      "rationale": "此句仍是帶保留的推測，不能取代下一個 speaker turn 的確定內部需要；也不代表 Peak 已批准關閉。",
      "answerHandling": "不保留 *I guess* 的發現過程；採用下一句的完整 proposal，並以請求語氣寫給 Anca。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Malcolm 以 *I guess* 暫時提出拍攝時關閉場地。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它引出 Eduardo 下一句更明確的「關閉整幢大樓」。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "此句仍是帶保留的推測，不能取代下一個 speaker turn 的確定內部需要；也不代表 Peak 已批准關閉。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不保留 *I guess* 的發現過程；採用下一句的完整 proposal，並以請求語氣寫給 Anca。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": true,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-skype-chat-need-to-close-peak-sky-deck",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 14,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-close-off-whole-building",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "close off the whole building",
      "exactPhrase": "“Yes, we’ll have to close off the whole building.”",
      "normalizedPhrase": "yes we ll have to close off the whole building",
      "translation": "「是的，我們需要關閉整幢大樓。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-close-off-whole-building",
      "tasks": [
        "B"
      ],
      "type": 2,
      "evidenceType": "Task B usable content",
      "typeLabel": "2 Task 2／拍攝範圍要求",
      "decision": "獨立寫入",
      "explanation": "製作方確認拍攝需要關閉整個 Sky Deck building。",
      "usefulness": "它直接回答 Anca 要求 actual filming details 的問題，亦不能被簡化成只封閉一小部分。",
      "rationale": "若刪去，場地無法知道 closure scope；沒有其他來源可完整取代 “whole building”。",
      "answerHandling": "以請求而非既成批准寫 *We would need the whole Sky Deck building to be closed during filming.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "製作方確認拍攝需要關閉整個 Sky Deck building。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它直接回答 Anca 要求 actual filming details 的問題，亦不能被簡化成只封閉一小部分。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "若刪去，場地無法知道 closure scope；沒有其他來源可完整取代 “whole building”。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "以請求而非既成批准寫 *We would need the whole Sky Deck building to be closed during filming.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": true,
      "replacesEarlierInformation": true,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-skype-chat-close-off-whole-building",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 15,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-what-we-did-in-new-york-might-be-answer",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "What we did in New York might be the answer",
      "exactPhrase": "“What we did in New York might be the answer though.”",
      "normalizedPhrase": "what we did in new york might be the answer though",
      "translation": "「我們在紐約採用的時間安排或許可以解決問題。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-what-we-did-in-new-york-might-be-answer",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／拍攝時間提議來源",
      "decision": "只用來判斷證據狀態",
      "explanation": "Eduardo 從 New York 前例抽取可重用的非營業時間拍攝方法。",
      "usefulness": "它表示下一句的 midnight timing 起初是內部 proposal，不是 Peak 已同意安排。",
      "rationale": "發現過程和 *might* 不需寫入；需要保留的是向 Anca 提出的具體時間保障。",
      "answerHandling": "不提 New York，直接提出 midnight-to-6 a.m. 的香港拍攝時段。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Eduardo 從 New York 前例抽取可重用的非營業時間拍攝方法。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它表示下一句的 midnight timing 起初是內部 proposal，不是 Peak 已同意安排。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "發現過程和 *might* 不需寫入；需要保留的是向 Anca 提出的具體時間保障。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不提 New York，直接提出 midnight-to-6 a.m. 的香港拍攝時段。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-skype-chat-what-we-did-in-new-york-might-be-answer",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 16,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-from-midnight-after-business-hours",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "from midnight … after business hours",
      "exactPhrase": "“There, we filmed from midnight after everything closed, after business hours”",
      "normalizedPhrase": "there we filmed from midnight after everything closed after business hours",
      "translation": "「當時我們在場地關門後、即非營業時間的午夜開始拍攝。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-from-midnight-after-business-hours",
      "tasks": [
        "B"
      ],
      "type": 2,
      "evidenceType": "Task B usable content",
      "typeLabel": "2 Task 2／低干擾拍攝時段",
      "decision": "合併寫入",
      "explanation": "可採用午夜開始、場地關門後的拍攝方法。",
      "usefulness": "它直接回答 operations disruption concern，因為拍攝不佔用正常營業時間。",
      "rationale": "開始時間需與 six hours 合併成 midnight-to-6 a.m.，並以 proposal 語氣呈現。",
      "answerHandling": "寫 *We propose filming from midnight, after business hours, until 6 a.m.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "可採用午夜開始、場地關門後的拍攝方法。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它直接回答 operations disruption concern，因為拍攝不佔用正常營業時間。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "開始時間需與 six hours 合併成 midnight-to-6 a.m.，並以 proposal 語氣呈現。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *We propose filming from midnight, after business hours, until 6 a.m.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-skype-chat-from-midnight-after-business-hours",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 17,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-we-can-suggest-this",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "we can suggest this…",
      "exactPhrase": "“we can suggest this to The Peak Sky Deck”",
      "normalizedPhrase": "we can suggest this to the peak sky deck",
      "translation": "「我們可以向 The Peak Sky Deck 提出這項安排。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-we-can-suggest-this",
      "tasks": [
        "B"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／提議狀態",
      "decision": "只用來判斷證據狀態",
      "explanation": "midnight timing 是製作方準備提交的建議，而非場地方已確認的決定。",
      "usefulness": "它控制 Task 9 的 modality，防止寫成 *The Peak will close from midnight*。",
      "rationale": "對方需要時間內容，不需知道內部曾說「可以建議」；但語氣必須保留 proposal 狀態。",
      "answerHandling": "使用 *We propose…* 或 *We could film…*，不可用 *It has been agreed that…*。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "midnight timing 是製作方準備提交的建議，而非場地方已確認的決定。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它控制 Task 9 的 modality，防止寫成 *The Peak will close from midnight*。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "對方需要時間內容，不需知道內部曾說「可以建議」；但語氣必須保留 proposal 狀態。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "使用 *We propose…* 或 *We could film…*，不可用 *It has been agreed that…*。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-skype-chat-we-can-suggest-this",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 18,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-only-take-six-hours",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "only take six hours",
      "exactPhrase": "“It should only take six hours to film too.”",
      "normalizedPhrase": "it should only take six hours to film too",
      "translation": "「拍攝應只需六小時。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-only-take-six-hours",
      "tasks": [
        "B"
      ],
      "type": 2,
      "evidenceType": "Task B usable content",
      "typeLabel": "2 Task 2／拍攝時間長度",
      "decision": "合併寫入",
      "explanation": "預計拍攝需要六小時。",
      "usefulness": "與 midnight start 合併後得出 6 a.m. 結束，令場地可評估干擾範圍。",
      "rationale": "*should* 表示預計而非已量度保證；答案須保留六小時並避免過度確定。",
      "answerHandling": "寫 *The shoot should last only six hours, from midnight to 6 a.m.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "預計拍攝需要六小時。"
        },
        {
          "label": "這句有甚麼用",
          "text": "與 midnight start 合併後得出 6 a.m. 結束，令場地可評估干擾範圍。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "*should* 表示預計而非已量度保證；答案須保留六小時並避免過度確定。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *The shoot should last only six hours, from midnight to 6 a.m.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": false,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-skype-chat-only-take-six-hours",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 19,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-wants-to-know-weight",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "wants to know the weight…",
      "exactPhrase": "“The Peak Sky Deck Manager wants to know the weight of the equipment you’ll be using.”",
      "normalizedPhrase": "the peak sky deck manager wants to know the weight of the equipment you ll be using",
      "translation": "「Peak Sky Deck 經理想知道拍攝器材的重量。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-wants-to-know-weight",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／器材表路線",
      "decision": "只作指路",
      "explanation": "Malcolm 把 Anca 的器材問題轉交 Eduardo。",
      "usefulness": "它指向下一封 equipment-list email，而不是自行提供重量。",
      "rationale": "內部轉述沒有具體答案；真正需要用的是表內各 row values 和 40 kg 閾值。",
      "answerHandling": "不寫經理「想知道」；直接列出符合 heavy 定義的兩件器材。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Malcolm 把 Anca 的器材問題轉交 Eduardo。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它指向下一封 equipment-list email，而不是自行提供重量。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "內部轉述沒有具體答案；真正需要用的是表內各 row values 和 40 kg 閾值。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫經理「想知道」；直接列出符合 heavy 定義的兩件器材。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-skype-chat-wants-to-know-weight",
      "routeTo": "equipment-email",
      "returnTo": "2015-data-skype-chat-wants-to-know-weight",
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 20,
      "routeDestinationEvidence": null,
      "routeReason": "Return to the already-read equipment table for the exact over-40kg items.",
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-can-you-send-me-that",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "Can you send me that?",
      "exactPhrase": "“Can you send me that?”",
      "normalizedPhrase": "can you send me that",
      "translation": "「你可以把資料寄給我嗎？」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-can-you-send-me-that",
      "tasks": [
        "B"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／內部行政要求",
      "decision": "不寫入答案",
      "explanation": "Malcolm 要 Eduardo 發送器材重量資料。",
      "usefulness": "它只推動文件流轉，沒有設備名稱、重量或對外保障。",
      "rationale": "後面的 email 已完成此要求；把內部請求寫給 Anca 沒有獨立作用。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Malcolm 要 Eduardo 發送器材重量資料。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它只推動文件流轉，沒有設備名稱、重量或對外保障。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "後面的 email 已完成此要求；把內部請求寫給 Anca 沒有獨立作用。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-skype-chat-can-you-send-me-that",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 21,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-i-ll-send-you-an-email-now",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "I’ll send you an email now.",
      "exactPhrase": "“No problem. I’ll send you an email now.”",
      "normalizedPhrase": "no problem i ll send you an email now",
      "translation": "「沒問題，我現在便寄電郵給你。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-i-ll-send-you-an-email-now",
      "tasks": [
        "B"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／器材資料更新",
      "decision": "只作指路",
      "explanation": "Eduardo 確認器材資料會以電郵提供。",
      "usefulness": "它把閱讀路線引到同一資料檔下一頁的 equipment list。",
      "rationale": "發送動作本身不是 Task 9 內容；後面的表格已取代這個未來承諾。",
      "answerHandling": "不寫內部電郵過程，直接使用表格結果。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Eduardo 確認器材資料會以電郵提供。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它把閱讀路線引到同一資料檔下一頁的 equipment list。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "發送動作本身不是 Task 9 內容；後面的表格已取代這個未來承諾。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫內部電郵過程，直接使用表格結果。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": true,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-skype-chat-i-ll-send-you-an-email-now",
      "routeTo": "equipment-email",
      "returnTo": "2015-data-skype-chat-i-ll-send-you-an-email-now",
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 22,
      "routeDestinationEvidence": null,
      "routeReason": "Return to the already-read email produced by this promise and continue with its exact table evidence.",
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-is-he-really-so-violent",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "Is he really so violent?",
      "exactPhrase": "“Is he really so violent?”",
      "normalizedPhrase": "is he really so violent",
      "translation": "「他真的那麼暴力嗎？」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-is-he-really-so-violent",
      "tasks": [
        "C"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 10 指控路線",
      "decision": "只作指路",
      "explanation": "Eduardo 因 Gossip Week 報道而詢問 Mark 的暴力形象。",
      "usefulness": "它引出 Malcolm 的 character counterclaim，並顯示 “violent” 原先是報道引發的疑問。",
      "rationale": "問句不能證明 Mark 暴力或不暴力；答案內容由 Gossip Week claim 與 Malcolm response 組成。",
      "answerHandling": "不保留問句，改為 *Gossip Week portrayed Mark as violent, but Malcolm described him as…*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Eduardo 因 Gossip Week 報道而詢問 Mark 的暴力形象。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它引出 Malcolm 的 character counterclaim，並顯示 “violent” 原先是報道引發的疑問。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "問句不能證明 Mark 暴力或不暴力；答案內容由 Gossip Week claim 與 Malcolm response 組成。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不保留問句，改為 *Gossip Week portrayed Mark as violent, but Malcolm described him as…*"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-skype-chat-is-he-really-so-violent",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": {
        "sourceId": "skype-chat",
        "preserveInitial": [
          "B"
        ],
        "revised": [
          "B",
          "C"
        ],
        "reason": "The chat moves from filming logistics to Mark Nelson and therefore adds Task C without erasing Task B."
      },
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 23,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-don-t-believe-that-rubbish",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "don’t believe that rubbish",
      "exactPhrase": "“don’t believe that rubbish”",
      "normalizedPhrase": "don t believe that rubbish",
      "translation": "「不要相信那些胡說。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-don-t-believe-that-rubbish",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／Malcolm 對報道的否定",
      "decision": "只用來判斷證據狀態",
      "explanation": "Malcolm 強烈否定 Gossip Week 的報道。",
      "usefulness": "它表明後面的 character statements 是支持 Mark 的 counterclaim，而非中立第三方裁決。",
      "rationale": "“rubbish” 是情緒化內部用語，與 factual fan article 不相稱；也不能自行證明報道虛假。",
      "answerHandling": "不使用侮辱字眼，只把 Malcolm 的具體 character defence 清楚歸屬給他。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Malcolm 強烈否定 Gossip Week 的報道。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它表明後面的 character statements 是支持 Mark 的 counterclaim，而非中立第三方裁決。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "“rubbish” 是情緒化內部用語，與 factual fan article 不相稱；也不能自行證明報道虛假。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不使用侮辱字眼，只把 Malcolm 的具體 character defence 清楚歸屬給他。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-skype-chat-don-t-believe-that-rubbish",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 24,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-mark-s-a-good-kid",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "Mark’s a good kid.",
      "exactPhrase": "“Mark’s a good kid.”",
      "normalizedPhrase": "mark s a good kid",
      "translation": "「Mark 是個好孩子。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-mark-s-a-good-kid",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／Malcolm 的品格反駁",
      "decision": "合併寫入",
      "explanation": "Malcolm 以熟識者身分正面評價 Mark 的品格。",
      "usefulness": "它反駁 Gossip Week 把 Mark 描繪成暴力、危險人物的說法。",
      "rationale": "“good kid” 本身較籠統，也仍是 Malcolm 的意見；須與 gentle／never done anything like this 合併並保留歸屬。",
      "answerHandling": "可寫 *Malcolm, who knows Mark, described him as gentle and said he had never behaved violently before.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Malcolm 以熟識者身分正面評價 Mark 的品格。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它反駁 Gossip Week 把 Mark 描繪成暴力、危險人物的說法。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "“good kid” 本身較籠統，也仍是 Malcolm 的意見；須與 gentle／never done anything like this 合併並保留歸屬。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可寫 *Malcolm, who knows Mark, described him as gentle and said he had never behaved violently before.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-skype-chat-mark-s-a-good-kid",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 25,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-gentle-as-a-lamb",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "Gentle as a lamb.",
      "exactPhrase": "“Gentle as a lamb.”",
      "normalizedPhrase": "gentle as a lamb",
      "translation": "「他像小羊般溫馴。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-gentle-as-a-lamb",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／不暴力品格反駁",
      "decision": "合併寫入",
      "explanation": "Malcolm 用比喻形容 Mark 一向溫和。",
      "usefulness": "它正面對應 Gossip Week 的 “vicious animal”／violent character claim。",
      "rationale": "為保持 factual tone，可保留 *gentle* 的核心意思而省略比喻；仍須標明這是 Malcolm 的說法。",
      "answerHandling": "與其他 character evidence 合併為 *Malcolm said Mark was gentle, not violent.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Malcolm 用比喻形容 Mark 一向溫和。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它正面對應 Gossip Week 的 “vicious animal”／violent character claim。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "為保持 factual tone，可保留 *gentle* 的核心意思而省略比喻；仍須標明這是 Malcolm 的說法。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "與其他 character evidence 合併為 *Malcolm said Mark was gentle, not violent.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-skype-chat-gentle-as-a-lamb",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 26,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-ask-anyone-who-knows-him",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "Ask anyone who knows him.",
      "exactPhrase": "“Ask anyone who knows him.”",
      "normalizedPhrase": "ask anyone who knows him",
      "translation": "「問任何認識他的人都會知道。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-ask-anyone-who-knows-him",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／修辭式支持",
      "decision": "不寫入答案",
      "explanation": "Malcolm 聲稱熟識 Mark 的人都會支持其品格評價。",
      "usefulness": "它加強 Malcolm 的語氣，卻沒有提供任何具名、可核實的額外來源。",
      "rationale": "把 “anyone” 寫成證據會過度概括；文章需要具體、可歸屬的說法。",
      "answerHandling": "省略，只保留 Malcolm 本人的 attributed defence。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Malcolm 聲稱熟識 Mark 的人都會支持其品格評價。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它加強 Malcolm 的語氣，卻沒有提供任何具名、可核實的額外來源。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "把 “anyone” 寫成證據會過度概括；文章需要具體、可歸屬的說法。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "省略，只保留 Malcolm 本人的 attributed defence。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-skype-chat-ask-anyone-who-knows-him",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 27,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-never-done-anything-like-this",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "never done anything like this",
      "exactPhrase": "“He’s never done anything like this in his life.”",
      "normalizedPhrase": "he s never done anything like this in his life",
      "translation": "「他一生從未做過這類事情。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-never-done-anything-like-this",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／過往行為反駁",
      "decision": "合併寫入",
      "explanation": "Malcolm 聲稱 Mark 過往從沒有同類暴力行為。",
      "usefulness": "它是官方內容核對所需的 “never done anything violent before” counterclaim。",
      "rationale": "這仍是 Malcolm 的品格證詞，不是警方紀錄；必須和 speaker attribution、gentle 結論合併。",
      "answerHandling": "寫 *Malcolm said Mark was gentle and had never behaved like this before.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Malcolm 聲稱 Mark 過往從沒有同類暴力行為。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是官方內容核對所需的 “never done anything violent before” counterclaim。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "這仍是 Malcolm 的品格證詞，不是警方紀錄；必須和 speaker attribution、gentle 結論合併。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *Malcolm said Mark was gentle and had never behaved like this before.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-skype-chat-never-done-anything-like-this",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 28,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-that-photographer-is-a-liar",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "That photographer … is a liar.",
      "exactPhrase": "“That photographer from Gossip Week is a liar.”",
      "normalizedPhrase": "that photographer from gossip week is a liar",
      "translation": "「Gossip Week 那名攝影記者是個說謊者。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-that-photographer-is-a-liar",
      "tasks": [
        "C"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／未證實人身指控",
      "decision": "不寫入答案",
      "explanation": "Malcolm 直接指責攝影記者說謊。",
      "usefulness": "它表達 Malcolm 的立場，但沒有提供獨立證據判定對方整體誠信。",
      "rationale": "Task 10 要 factual、非 “he said, she said”；複製人身攻擊會破壞客觀語氣，也超出可核實反駁。",
      "answerHandling": "完全省略，改用 Mark 的具體事件 account 和 Malcolm 的具體 character statement。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Malcolm 直接指責攝影記者說謊。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它表達 Malcolm 的立場，但沒有提供獨立證據判定對方整體誠信。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 10 要 factual、非 “he said, she said”；複製人身攻擊會破壞客觀語氣，也超出可核實反駁。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略，改用 Mark 的具體事件 account 和 Malcolm 的具體 character statement。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-skype-chat-that-photographer-is-a-liar",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 29,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-i-guess-you-re-right-catch-you-later",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": null,
      "heading": "I guess you’re right. Catch you later.",
      "exactPhrase": "“I guess you’re right. Catch you later.”",
      "normalizedPhrase": "i guess you re right catch you later",
      "translation": "「我想你說得對，稍後再談。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-skype-chat-i-guess-you-re-right-catch-you-later",
      "tasks": [
        "C"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／含糊認同和結束語",
      "decision": "不寫入答案",
      "explanation": "Eduardo 暫時接受 Malcolm 的說法並結束對話。",
      "usefulness": "它只關閉 speaker turn，沒有新增 Mark 的行為證據。",
      "rationale": "*I guess* 不是獨立確認，不能把 Malcolm 的意見提升為客觀事實；closing 亦無任務用途。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Eduardo 暫時接受 Malcolm 的說法並結束對話。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它只關閉 speaker turn，沒有新增 Mark 的行為證據。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "*I guess* 不是獨立確認，不能把 Malcolm 的意見提升為客觀事實；closing 亦無任務用途。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-skype-chat-i-guess-you-re-right-catch-you-later",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 30,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-skype-chat-skype-interface-and-timestamps",
      "sourceId": "skype-chat",
      "printedPage": 8,
      "readerPage": 8,
      "sectionSelector": "#page-8 .bubble-skype",
      "scopeSelector": "#page-8 .bubble-skype",
      "targetSelector": "#page-8 .skype-window > .skype-top, #page-8 .skype-message > small",
      "heading": "Visual element: Skype interface and timestamps",
      "exactPhrase": "Menus, contact graphics, message-history filters and individual clock times frame the chat; the page-level date identifies the conversation day.",
      "normalizedPhrase": "menus contact graphics message history filters and individual clock times frame the chat the page level date identifies the conversation day",
      "translation": "選單、聯絡人圖像、訊息篩選和逐則時鐘時間圍繞對話；頁面日期則確定整段對話的日期。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-skype-chat-skype-interface-and-timestamps",
      "tasks": [
        "C"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／介面和頁面裝飾",
      "decision": "不寫入答案",
      "explanation": "Skype 模擬介面提供版面真實感和訊息順序。",
      "usefulness": "13 April 日期有助 chronology；其餘按鈕、篩選和分鐘級時間沒有獨立答案功能。",
      "rationale": "刪除介面後，所有可用說話、講者和先後仍完整；逐則時間也不屬 Task 9 或 10 內容。",
      "answerHandling": "全部省略，不把介面文字或 clock times 寫入成品。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Skype 模擬介面提供版面真實感和訊息順序。"
        },
        {
          "label": "這句有甚麼用",
          "text": "13 April 日期有助 chronology；其餘按鈕、篩選和分鐘級時間沒有獨立答案功能。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "刪除介面後，所有可用說話、講者和先後仍完整；逐則時間也不屬 Task 9 或 10 內容。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "全部省略，不把介面文字或 clock times 寫入成品。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-skype-chat-skype-interface-and-timestamps",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 5,
      "sourceUnitOrder": 31,
      "sequenceTask": "B"
    },
    {
      "id": "2015-data-gossip-week-article-from-gossip-week-magazine",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .bubble-gossip > h2:first-of-type",
      "targetSelector": null,
      "heading": "Article from Gossip Week magazine",
      "exactPhrase": "“Article from Gossip Week magazine”",
      "normalizedPhrase": "article from gossip week magazine",
      "translation": "「《Gossip Week》雜誌文章。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-article-from-gossip-week-magazine",
      "tasks": [
        "C"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／指控來源",
      "decision": "只作指路",
      "explanation": "以下 headline、caption 和 Ruari King 說法均在 Gossip Week 的框架內出現。",
      "usefulness": "它確立來源歸屬，防止把雜誌的編輯語氣或攝影記者指控當成客觀裁決。",
      "rationale": "雜誌名稱本身不是 incident fact，但 Task 10 必須以 *Gossip Week claimed…* 標示指控。",
      "answerHandling": "不介紹雜誌背景；在每組相關指控前保留來源名稱。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "以下 headline、caption 和 Ruari King 說法均在 Gossip Week 的框架內出現。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它確立來源歸屬，防止把雜誌的編輯語氣或攝影記者指控當成客觀裁決。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "雜誌名稱本身不是 incident fact，但 Task 10 必須以 *Gossip Week claimed…* 標示指控。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不介紹雜誌背景；在每組相關指控前保留來源名稱。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-gossip-week-article-from-gossip-week-magazine",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 0,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-nelson-leaves-his-mark",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "Nelson Leaves His Mark…",
      "exactPhrase": "“Nelson Leaves His Mark on our Photographer”",
      "normalizedPhrase": "nelson leaves his mark on our photographer",
      "translation": "「Nelson 在本刊攝影記者身上『留下印記』。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-nelson-leaves-his-mark",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／雙關標題",
      "decision": "不寫入答案",
      "explanation": "標題以 Mark 的名字作雙關，暗示他傷害攝影記者。",
      "usefulness": "它顯示報道的煽情立場，但沒有說明事件經過或傷勢證據。",
      "rationale": "Task 10 要 factual 且不可直接引語；保留雙關會複製 tabloid tone，亦不能替代具體 claim。",
      "answerHandling": "省略 headline，改述可明確歸屬的三組指控。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "標題以 Mark 的名字作雙關，暗示他傷害攝影記者。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它顯示報道的煽情立場，但沒有說明事件經過或傷勢證據。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 10 要 factual 且不可直接引語；保留雙關會複製 tabloid tone，亦不能替代具體 claim。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "省略 headline，改述可明確歸屬的三組指控。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-gossip-week-nelson-leaves-his-mark",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 1,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-mad-mark",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "Mad Mark",
      "exactPhrase": "“Mad Mark’s done it this time”",
      "normalizedPhrase": "mad mark s done it this time",
      "translation": "「『瘋狂 Mark』這次又闖禍了。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-mad-mark",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／雜誌的暴力人物塑造",
      "decision": "只保留結論",
      "explanation": "Gossip Week 以侮辱性標籤把 Mark 塑造成失控人物。",
      "usefulness": "它屬「Mark violent／dangerous」claim chain，但不是中立品格描述。",
      "rationale": "文章應保留雜誌作出暴力形象指控的結論，卻不可照抄 *Mad Mark*。",
      "answerHandling": "寫 *Gossip Week portrayed Mark as violent and dangerous*，並緊接 Malcolm 的 attributed counterclaim。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Gossip Week 以侮辱性標籤把 Mark 塑造成失控人物。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它屬「Mark violent／dangerous」claim chain，但不是中立品格描述。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "文章應保留雜誌作出暴力形象指控的結論，卻不可照抄 *Mad Mark*。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *Gossip Week portrayed Mark as violent and dangerous*，並緊接 Malcolm 的 attributed counterclaim。"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": true,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-gossip-week-mad-mark",
      "routeTo": "skype-chat",
      "returnTo": "2015-data-gossip-week-mad-mark",
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 2,
      "routeDestinationEvidence": "2015-data-skype-chat-mark-s-a-good-kid",
      "routeReason": "Compare the magazine’s violent framing with Malcolm’s already-read attributed character evidence.",
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-leaves-one-of-our-photographers-in-gutter",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "leaves one of our photographers in the gutter",
      "exactPhrase": "“he leaves one of our photographers in the gutter”",
      "normalizedPhrase": "he leaves one of our photographers in the gutter",
      "translation": "「他令本刊一名攝影記者倒在路旁。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-leaves-one-of-our-photographers-in-gutter",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／編輯式事件指控",
      "decision": "只用來判斷證據狀態",
      "explanation": "副標題暗示 Mark 令攝影記者倒地。",
      "usefulness": "它與 Ruari 後面的 pushed-me-over claim 一致，但只屬雜誌的先行概括。",
      "rationale": "更精確的有歸屬指控和 Mark counterclaim 已在正文／news transcript 出現；重複 headline 語句沒有獨立貢獻。",
      "answerHandling": "不寫 *in the gutter*，只保留 *Gossip Week claimed that Mark pushed the photographer over.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "副標題暗示 Mark 令攝影記者倒地。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它與 Ruari 後面的 pushed-me-over claim 一致，但只屬雜誌的先行概括。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "更精確的有歸屬指控和 Mark counterclaim 已在正文／news transcript 出現；重複 headline 語句沒有獨立貢獻。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫 *in the gutter*，只保留 *Gossip Week claimed that Mark pushed the photographer over.*"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-gossip-week-leaves-one-of-our-photographers-in-gutter",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 3,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-along-with-his-reputation",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "along with his reputation",
      "exactPhrase": "“along with his reputation”",
      "normalizedPhrase": "along with his reputation",
      "translation": "「也令自己的聲譽受損。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-along-with-his-reputation",
      "tasks": [
        "C"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／編輯式後果判斷",
      "decision": "不寫入答案",
      "explanation": "雜誌認為事件損害 Mark 的名聲。",
      "usefulness": "它是宣傳式評論，沒有量度聲譽或提供新的事件證據。",
      "rationale": "Task 10 要處理具體 claims 和 rebuttals；加入聲譽推測會偏離 required chain。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "雜誌認為事件損害 Mark 的名聲。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是宣傳式評論，沒有量度聲譽或提供新的事件證據。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 10 要處理具體 claims 和 rebuttals；加入聲譽推測會偏離 required chain。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-gossip-week-along-with-his-reputation",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 4,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-gossip-week-byline-and-publication-time",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": "#page-9 .gossip-byline",
      "heading": "Visual element: Gossip Week byline and publication time",
      "exactPhrase": "The byline reads “By Bob Murdoch (London) — 14th March 2015 8:35pm GMT”.",
      "normalizedPhrase": "the byline reads by bob murdoch london 14th march 2015 8 35pm gmt",
      "translation": "署名欄顯示作者為 Bob Murdoch（London），發布時間為 2015 年 3 月 14 日晚上 8:35 GMT。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-gossip-week-gossip-week-byline-and-publication-time",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／文件日期和來源地",
      "decision": "只用來判斷證據狀態",
      "explanation": "文章在 London 標示，發布於 14 March；這不是事件地點。",
      "usefulness": "它讓後文 “yesterday” 可換算為 13 March，並防止把 London byline 誤當 Notting Hill incident location。",
      "rationale": "Task 10 需要事件日期 13 March，不需完整刊登時間、作者和 GMT。",
      "answerHandling": "只保留由日期鏈得出的 *The incident happened on 13 March*。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "文章在 London 標示，發布於 14 March；這不是事件地點。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它讓後文 “yesterday” 可換算為 13 March，並防止把 London byline 誤當 Notting Hill incident location。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 10 需要事件日期 13 March，不需完整刊登時間、作者和 GMT。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "只保留由日期鏈得出的 *The incident happened on 13 March*。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-gossip-week-gossip-week-byline-and-publication-time",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 5,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-mark-nelson-bubblegum",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "Mark Nelson … Bubblegum",
      "exactPhrase": "“Mark Nelson of the hip new pop band Bubblegum”",
      "normalizedPhrase": "mark nelson of the hip new pop band bubblegum",
      "translation": "「新晉流行樂隊 Bubblegum 的 Mark Nelson。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-mark-nelson-bubblegum",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／人物背景和編輯評語",
      "decision": "不寫入答案",
      "explanation": "雜誌識別 Mark 所屬樂隊，並以 *hip new* 加入宣傳式形容。",
      "usefulness": "它方便一般雜誌讀者辨認人物，但香港歌迷網站讀者已知道 Mark 和 Bubblegum。",
      "rationale": "官方 audience guidance 視這類 shared knowledge 為多餘；*hip new* 也不是事實內容點。",
      "answerHandling": "文章可直接用 *Mark*，不重複介紹他是 Bubblegum 成員。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "雜誌識別 Mark 所屬樂隊，並以 *hip new* 加入宣傳式形容。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它方便一般雜誌讀者辨認人物，但香港歌迷網站讀者已知道 Mark 和 Bubblegum。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "官方 audience guidance 視這類 shared knowledge 為多餘；*hip new* 也不是事實內容點。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "文章可直接用 *Mark*，不重複介紹他是 Bubblegum 成員。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-gossip-week-mark-nelson-bubblegum",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 6,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-something-to-chew-on",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "something to chew on",
      "exactPhrase": "“will have something to chew on over the next few weeks”",
      "normalizedPhrase": "will have something to chew on over the next few weeks",
      "translation": "「未來數星期他會有事情要『細嚼』。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-something-to-chew-on",
      "tasks": [
        "C"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／樂隊名稱雙關",
      "decision": "不寫入答案",
      "explanation": "雜誌以 Bubblegum 的名稱作 “chew” 雙關。",
      "usefulness": "它只增加 tabloid entertainment tone，沒有事件事實。",
      "rationale": "直接引語被禁止，雙關亦不適合嚴肅、資訊性的 fan article。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "雜誌以 Bubblegum 的名稱作 “chew” 雙關。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它只增加 tabloid entertainment tone，沒有事件事實。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "直接引語被禁止，雙關亦不適合嚴肅、資訊性的 fan article。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-gossip-week-something-to-chew-on",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 7,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-according-to-ruari-king",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "According to … Ruari King",
      "exactPhrase": "“According to one of our Gossip Week photographers, Ruari King”",
      "normalizedPhrase": "according to one of our gossip week photographers ruari king",
      "translation": "「據 Gossip Week 攝影記者 Ruari King 所說。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-according-to-ruari-king",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／指控來源歸屬",
      "decision": "合併寫入",
      "explanation": "pushed、injured 和 cannot walk 等內容源自 Ruari King／Gossip Week。",
      "usefulness": "它防止把爭議指控寫成已證實客觀事實。",
      "rationale": "attribution 必須與每組實質 claim 合併；單獨介紹 Ruari 沒有內容價值。",
      "answerHandling": "使用 *Gossip Week’s photographer, Ruari King, claimed that…* 或較精簡 *Gossip Week claimed that…*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "pushed、injured 和 cannot walk 等內容源自 Ruari King／Gossip Week。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它防止把爭議指控寫成已證實客觀事實。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "attribution 必須與每組實質 claim 合併；單獨介紹 Ruari 沒有內容價值。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "使用 *Gossip Week’s photographer, Ruari King, claimed that…* 或較精簡 *Gossip Week claimed that…*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-gossip-week-according-to-ruari-king",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 8,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-went-for-him-like-a-vicious-animal",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "went for him like a vicious animal",
      "exactPhrase": "“Nelson went for him like a vicious animal yesterday.”",
      "normalizedPhrase": "nelson went for him like a vicious animal yesterday",
      "translation": "「King 聲稱 Nelson 昨天像兇猛野獸般撲向他。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-went-for-him-like-a-vicious-animal",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／暴力形象指控",
      "decision": "合併寫入",
      "explanation": "Ruari 以強烈比喻指控 Mark 具有攻擊性。",
      "usefulness": "它構成 “violent／dangerous／animal-like” claim chain，須與 Malcolm 的 gentle／never-before counterclaim 配對。",
      "rationale": "為保持 factual tone 和 no-direct-quotes rule，應保留暴力指控的核心而省略煽情比喻；來源歸屬不可刪。",
      "answerHandling": "寫 *Gossip Week portrayed Mark as violent and dangerous; however, Malcolm described him as gentle…*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Ruari 以強烈比喻指控 Mark 具有攻擊性。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它構成 “violent／dangerous／animal-like” claim chain，須與 Malcolm 的 gentle／never-before counterclaim 配對。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "為保持 factual tone 和 no-direct-quotes rule，應保留暴力指控的核心而省略煽情比喻；來源歸屬不可刪。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *Gossip Week portrayed Mark as violent and dangerous; however, Malcolm described him as gentle…*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-gossip-week-went-for-him-like-a-vicious-animal",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 9,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-yesterday",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "yesterday",
      "exactPhrase": "“yesterday”",
      "normalizedPhrase": "yesterday",
      "translation": "「昨天。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-yesterday",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／相對事件日期",
      "decision": "合併寫入",
      "explanation": "事件發生在 14 March 文章發布前一天，即 13 March 2015。",
      "usefulness": "它提供 brief summary 所需的事件日期。",
      "rationale": "“yesterday” 脫離原文章會失去參照；必須與 byline date 合併成絕對日期。",
      "answerHandling": "寫 *The incident occurred on 13 March.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "事件發生在 14 March 文章發布前一天，即 13 March 2015。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它提供 brief summary 所需的事件日期。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "“yesterday” 脫離原文章會失去參照；必須與 byline date 合併成絕對日期。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *The incident occurred on 13 March.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-gossip-week-yesterday",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 10,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-i-was-down-in-notting-hill",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "I was down in Notting Hill",
      "exactPhrase": "“I was down in Notting Hill taking some photos…”",
      "normalizedPhrase": "i was down in notting hill taking some photos",
      "translation": "「我當時在 Notting Hill 拍照。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-i-was-down-in-notting-hill",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／事件地點",
      "decision": "合併寫入",
      "explanation": "Ruari 把事件地點定在 London 的 Notting Hill。",
      "usefulness": "它是 Task 10 brief summary 的指定地點資料。",
      "rationale": "地點需與 13 March 和 Mark walking near home 合併；單獨說 Ruari 在該處拍照仍不是完整 summary。",
      "answerHandling": "寫 *On 13 March, Mark was walking near his home in Notting Hill, London…*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Ruari 把事件地點定在 London 的 Notting Hill。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是 Task 10 brief summary 的指定地點資料。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "地點需與 13 March 和 Mark walking near home 合併；單獨說 Ruari 在該處拍照仍不是完整 summary。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *On 13 March, Mark was walking near his home in Notting Hill, London…*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-gossip-week-i-was-down-in-notting-hill",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 11,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-taking-some-photos-of-celebrities",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "taking some photos of the celebrities…",
      "exactPhrase": "“taking some photos of the celebrities that live there”",
      "normalizedPhrase": "taking some photos of the celebrities that live there",
      "translation": "「拍攝居於當地的名人。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-taking-some-photos-of-celebrities",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／Ruari 自述的活動",
      "decision": "不寫入答案",
      "explanation": "Ruari 聲稱自己在 Notting Hill 拍攝當地名人。",
      "usefulness": "它提供事件前的背景，但沒有直接回答三組指控或 Mark 當時在做甚麼。",
      "rationale": "brief summary 篇幅有限，官方內容集中日期、地點和 Mark 行為；攝影記者的一般目的可刪而不失必要意思。",
      "answerHandling": "省略，直接進入他接近 Mark 及後續爭議。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Ruari 聲稱自己在 Notting Hill 拍攝當地名人。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它提供事件前的背景，但沒有直接回答三組指控或 Mark 當時在做甚麼。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "brief summary 篇幅有限，官方內容集中日期、地點和 Mark 行為；攝影記者的一般目的可刪而不失必要意思。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "省略，直接進入他接近 Mark 及後續爭議。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-gossip-week-taking-some-photos-of-celebrities",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 12,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-went-over-to-take-his-picture",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "went over to take his picture",
      "exactPhrase": "“I went over to take his picture.”",
      "normalizedPhrase": "i went over to take his picture",
      "translation": "「我走過去替他拍照。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-went-over-to-take-his-picture",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／Ruari 的事件前因",
      "decision": "只用來判斷證據狀態",
      "explanation": "Ruari 承認自己主動接近 Mark 拍攝。",
      "usefulness": "它與 Mark 說攝影記者走到面前拍照部分相符，但仍沒有說明誰令誰跌倒。",
      "rationale": "這項共同背景可支持事件脈絡，卻不是官方必寫內容；刪去不會破壞三組 claim–counterclaim。",
      "answerHandling": "不另寫 approached-him 背景；直接進入 Gossip Week 的 push claim 和 Mark 的 counterclaim。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Ruari 承認自己主動接近 Mark 拍攝。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它與 Mark 說攝影記者走到面前拍照部分相符，但仍沒有說明誰令誰跌倒。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "這項共同背景可支持事件脈絡，卻不是官方必寫內容；刪去不會破壞三組 claim–counterclaim。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不另寫 approached-him 背景；直接進入 Gossip Week 的 push claim 和 Mark 的 counterclaim。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-gossip-week-went-over-to-take-his-picture",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 13,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-he-went-crazy",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "He went crazy",
      "exactPhrase": "“He went crazy”",
      "normalizedPhrase": "he went crazy",
      "translation": "「他突然發狂。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-he-went-crazy",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／失控指控",
      "decision": "合併寫入",
      "explanation": "Ruari 聲稱 Mark 當時失去控制。",
      "usefulness": "它加強 Gossip Week 的 violent/dangerous character claim。",
      "rationale": "*went crazy* 是帶評價的 claim，不能作客觀事實；應與其他暴力描述合併並保留來源。",
      "answerHandling": "用中性間接引語 *The magazine alleged that Mark became violent*，不可直接引用。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Ruari 聲稱 Mark 當時失去控制。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它加強 Gossip Week 的 violent/dangerous character claim。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "*went crazy* 是帶評價的 claim，不能作客觀事實；應與其他暴力描述合併並保留來源。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "用中性間接引語 *The magazine alleged that Mark became violent*，不可直接引用。"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-gossip-week-he-went-crazy",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 14,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-pushed-me-over",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "pushed me over",
      "exactPhrase": "“He went crazy and pushed me over.”",
      "normalizedPhrase": "he went crazy and pushed me over",
      "translation": "「Ruari 聲稱 Mark 發狂並把他推倒。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-pushed-me-over",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／核心推倒指控",
      "decision": "合併寫入",
      "explanation": "Gossip Week／Ruari 把跌倒原因歸咎於 Mark 推人。",
      "usefulness": "它是第一組 required claim，須立即配對 Mark 的 photographer-walking-backwards-and-fell account 及 Mark tried to help。",
      "rationale": "單獨寫會令文章只呈現指控；完整 factual treatment 必須保留 attribution 和 counterclaim。",
      "answerHandling": "寫 *Gossip Week claimed that Mark pushed King over. Mark said King fell while walking backwards and that he tried to help him up.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Gossip Week／Ruari 把跌倒原因歸咎於 Mark 推人。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是第一組 required claim，須立即配對 Mark 的 photographer-walking-backwards-and-fell account 及 Mark tried to help。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "單獨寫會令文章只呈現指控；完整 factual treatment 必須保留 attribution 和 counterclaim。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *Gossip Week claimed that Mark pushed King over. Mark said King fell while walking backwards and that he tried to help him up.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-gossip-week-pushed-me-over",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 15,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-gossip-week-incident-photograph",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": "#page-9 .gossip-sheet > figure",
      "heading": "Visual element: Gossip Week incident photograph",
      "exactPhrase": "The photograph shows several people gathered around a person lying or sitting low on the ground; the image alone does not visibly establish who caused the fall.",
      "normalizedPhrase": "the photograph shows several people gathered around a person lying or sitting low on the ground the image alone does not visibly establish who caused the fall",
      "translation": "相片可見數人圍在一名倒臥或坐低在地上的人旁邊；單憑畫面不能看出誰令他跌倒。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-gossip-week-gossip-week-incident-photograph",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／有限視覺觀察",
      "decision": "只用來判斷證據狀態",
      "explanation": "相片支持有人在地上及旁人聚集，但沒有捕捉 alleged push 的動作。",
      "usefulness": "它防止把 caption 的 “attacked him” 當成由像素直接證明。",
      "rationale": "Task 10 可由文字來源交代相互衝突說法；相片沒有新增可安全寫入的因果結論。",
      "answerHandling": "不以相片聲稱 Mark attacked Ruari；保留 claim attribution。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "相片支持有人在地上及旁人聚集，但沒有捕捉 alleged push 的動作。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它防止把 caption 的 “attacked him” 當成由像素直接證明。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 10 可由文字來源交代相互衝突說法；相片沒有新增可安全寫入的因果結論。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不以相片聲稱 Mark attacked Ruari；保留 claim attribution。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-gossip-week-gossip-week-incident-photograph",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 16,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-after-mark-nelson-attacked-him",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "after Mark Nelson … attacked him",
      "exactPhrase": "“after Mark Nelson of Bubblegum attacked him”",
      "normalizedPhrase": "after mark nelson of bubblegum attacked him",
      "translation": "「在 Bubblegum 的 Mark Nelson 襲擊他之後。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-after-mark-nelson-attacked-him",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／圖片說明的襲擊指控",
      "decision": "只用來判斷證據狀態",
      "explanation": "Gossip Week 的 caption 把 “Mark attacked him” 寫成肯定說法。",
      "usefulness": "它顯示雜誌的立場，但不是相片能獨立證明的視覺事實。",
      "rationale": "相同 push claim 已由 Ruari 引語更清楚提供；caption 只加強其被雜誌宣稱的狀態，不能升級為客觀真相。",
      "answerHandling": "不另寫 caption；以 *Gossip Week claimed…* 保持歸屬。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Gossip Week 的 caption 把 “Mark attacked him” 寫成肯定說法。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它顯示雜誌的立場，但不是相片能獨立證明的視覺事實。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "相同 push claim 已由 Ruari 引語更清楚提供；caption 只加強其被雜誌宣稱的狀態，不能升級為客觀真相。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不另寫 caption；以 *Gossip Week claimed…* 保持歸屬。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-gossip-week-after-mark-nelson-attacked-him",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 17,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-latest-victim-of-celebrity-violence",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "latest victim of celebrity violence",
      "exactPhrase": "“The latest victim of celebrity violence”",
      "normalizedPhrase": "the latest victim of celebrity violence",
      "translation": "「名人暴力的最新受害者。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-latest-victim-of-celebrity-violence",
      "tasks": [
        "C"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／編輯式定性",
      "decision": "不寫入答案",
      "explanation": "雜誌在爭議尚未解決時把 Ruari 定性為 violence victim。",
      "usefulness": "它反映報道立場，沒有提供新事件細節。",
      "rationale": "factual article 不能預先裁定 alleged violence 已證實；寫入會消除 counterclaim 的空間。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "雜誌在爭議尚未解決時把 Ruari 定性為 violence victim。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它反映報道立場，沒有提供新事件細節。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "factual article 不能預先裁定 alleged violence 已證實；寫入會消除 counterclaim 的空間。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-gossip-week-latest-victim-of-celebrity-violence",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 18,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-worried-about-physical-harm",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "worried about the physical harm…",
      "exactPhrase": "“King is now worried about the physical harm Nelson has done to him.”",
      "normalizedPhrase": "king is now worried about the physical harm nelson has done to him",
      "translation": "「King 表示擔心 Nelson 對他造成的身體傷害。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-worried-about-physical-harm",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／報道的傷勢框架",
      "decision": "只用來判斷證據狀態",
      "explanation": "文章把後面的傷勢說法預先歸因於 Mark。",
      "usefulness": "它引出 “serious injuries／cannot walk” claim，但沒有醫療證據。",
      "rationale": "更具體的 direct quote claims 已足夠；此 editorial bridge 不能額外證明因果。",
      "answerHandling": "不寫擔憂框架，只把具體傷勢指控歸給 Gossip Week／King。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "文章把後面的傷勢說法預先歸因於 Mark。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它引出 “serious injuries／cannot walk” claim，但沒有醫療證據。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "更具體的 direct quote claims 已足夠；此 editorial bridge 不能額外證明因果。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫擔憂框架，只把具體傷勢指控歸給 Gossip Week／King。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-gossip-week-worried-about-physical-harm",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 19,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-real-serious-injuries",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "real serious injuries",
      "exactPhrase": "“He’s done me some real serious injuries.”",
      "normalizedPhrase": "he s done me some real serious injuries",
      "translation": "「他令我受了非常嚴重的傷。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-real-serious-injuries",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／嚴重受傷指控",
      "decision": "合併寫入",
      "explanation": "Ruari 聲稱 Mark 令他嚴重受傷。",
      "usefulness": "它是第二組 required claim 的一部分，須與 cannot walk 和其後站起繼續拍照的 counterclaim 配對。",
      "rationale": "沒有醫療證明，不能寫成 objective injury finding；完整處理需保留 *claimed* 和相反行為證據。",
      "answerHandling": "寫 *King claimed that he was seriously injured and unable to walk, but Mark said he soon got up and continued taking photographs.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Ruari 聲稱 Mark 令他嚴重受傷。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是第二組 required claim 的一部分，須與 cannot walk 和其後站起繼續拍照的 counterclaim 配對。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "沒有醫療證明，不能寫成 objective injury finding；完整處理需保留 *claimed* 和相反行為證據。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *King claimed that he was seriously injured and unable to walk, but Mark said he soon got up and continued taking photographs.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-gossip-week-real-serious-injuries",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 20,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-violent-people-like-him-are-a-danger",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "Violent people like him are a danger…",
      "exactPhrase": "“Violent people like him are a danger to honest hard working people like myself.”",
      "normalizedPhrase": "violent people like him are a danger to honest hard working people like myself",
      "translation": "「像他那樣的暴力人物會危害像我這樣誠實勤奮的人。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-violent-people-like-him-are-a-danger",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／危險人物指控",
      "decision": "合併寫入",
      "explanation": "Ruari 把 Mark 歸類為暴力且危險的人。",
      "usefulness": "它是第三組 character claim，與 “vicious animal／went crazy” 同方向。",
      "rationale": "應保留 “violent/dangerous” 核心而去除自我美化和直接引語；並緊接 Malcolm 的 attributed defence。",
      "answerHandling": "寫 *The magazine also portrayed Mark as violent and dangerous. In contrast, Malcolm said…*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Ruari 把 Mark 歸類為暴力且危險的人。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是第三組 character claim，與 “vicious animal／went crazy” 同方向。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "應保留 “violent/dangerous” 核心而去除自我美化和直接引語；並緊接 Malcolm 的 attributed defence。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *The magazine also portrayed Mark as violent and dangerous. In contrast, Malcolm said…*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-gossip-week-violent-people-like-him-are-a-danger",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 21,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-honest-hard-working-people-like-myself",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "honest hard working people like myself",
      "exactPhrase": "“honest hard working people like myself”",
      "normalizedPhrase": "honest hard working people like myself",
      "translation": "「像我這樣誠實勤奮的人。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-honest-hard-working-people-like-myself",
      "tasks": [
        "C"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／自我評價",
      "decision": "不寫入答案",
      "explanation": "Ruari 對自己的品格作正面描述。",
      "usefulness": "它加強其修辭對比，沒有證明推倒、傷勢或 Mark 品格。",
      "rationale": "Task 10 不要求評價 Ruari 是否誠實勤奮；保留會轉移焦點並複製主觀語氣。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Ruari 對自己的品格作正面描述。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它加強其修辭對比，沒有證明推倒、傷勢或 Mark 品格。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 10 不要求評價 Ruari 是否誠實勤奮；保留會轉移焦點並複製主觀語氣。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-gossip-week-honest-hard-working-people-like-myself",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 22,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-gossip-week-my-legs-are-so-sore-that-i-can-t-walk",
      "sourceId": "gossip-week",
      "printedPage": 9,
      "readerPage": 9,
      "sectionSelector": "#page-9 .bubble-gossip",
      "scopeSelector": "#page-9 .gossip-sheet",
      "targetSelector": null,
      "heading": "My legs are so sore that I can’t walk.",
      "exactPhrase": "“My legs are so sore that I can’t walk.”",
      "normalizedPhrase": "my legs are so sore that i can t walk",
      "translation": "「我的雙腿痛得無法走路。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-gossip-week-my-legs-are-so-sore-that-i-can-t-walk",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／不能走路指控",
      "decision": "合併寫入",
      "explanation": "Ruari 聲稱腿部疼痛令他不能步行。",
      "usefulness": "它使第二組 injury claim 具體化，並可與 Mark 所說他站起、跑動、繼續拍照形成直接反駁。",
      "rationale": "單寫會把未證實傷勢當成結論；必須保留 claim owner 和 equivalent counterclaim。",
      "answerHandling": "與 serious injury 合併，再立即寫 *Mark said King got back on his feet and continued taking photographs.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Ruari 聲稱腿部疼痛令他不能步行。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它使第二組 injury claim 具體化，並可與 Mark 所說他站起、跑動、繼續拍照形成直接反駁。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "單寫會把未證實傷勢當成結論；必須保留 claim owner 和 equivalent counterclaim。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "與 serious injury 合併，再立即寫 *Mark said King got back on his feet and continued taking photographs.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-gossip-week-my-legs-are-so-sore-that-i-can-t-walk",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 6,
      "sourceUnitOrder": 23,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-extract-of-transcript",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "Extract of transcript…",
      "exactPhrase": "“Extract of transcript of UK news programme A Closer Look at the Week’s News”",
      "normalizedPhrase": "extract of transcript of uk news programme a closer look at the week s news",
      "translation": "「英國新聞節目《A Closer Look at the Week’s News》謄本節錄。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-extract-of-transcript",
      "tasks": [
        "C"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Task 10 證據來源",
      "decision": "只作指路",
      "explanation": "以下內容由記者、Bernie Lee、警員、Donna Rae 和 Mark Nelson 分別發言。",
      "usefulness": "它確立 speaker turns 和新聞來源，讓 comparator facts、警方轉述、記者推論和 Mark account 保持分離。",
      "rationale": "節目名稱不是 fan article 的必要內容；真正有用的是各講者提供的具體事件和反駁。",
      "answerHandling": "不介紹節目名稱，按需要以 *Mark said…*、*Police reported…* 等保留歸屬。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "以下內容由記者、Bernie Lee、警員、Donna Rae 和 Mark Nelson 分別發言。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它確立 speaker turns 和新聞來源，讓 comparator facts、警方轉述、記者推論和 Mark account 保持分離。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "節目名稱不是 fan article 的必要內容；真正有用的是各講者提供的具體事件和反駁。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不介紹節目名稱，按需要以 *Mark said…*、*Police reported…* 等保留歸屬。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-extract-of-transcript",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 0,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-violent-incidents-involving-celebrities-and-paparazzi",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "violent incidents involving celebrities and the paparazzi",
      "exactPhrase": "“the violent incidents involving celebrities and the paparazzi”",
      "normalizedPhrase": "the violent incidents involving celebrities and the paparazzi",
      "translation": "「涉及名人和狗仔隊的暴力事件。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-violent-incidents-involving-celebrities-and-paparazzi",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／新聞主題概括",
      "decision": "只用來判斷證據狀態",
      "explanation": "記者把本週多宗名人與攝影記者衝突列為共同新聞主題。",
      "usefulness": "它說明 Bernie、Donna 和 Mark 三個分支為何放在同一節目，但沒有判定每宗事件責任。",
      "rationale": "Task 10 只需簡述兩宗 similar incidents，不需加入泛論；“violent” 也不能自動套用到 Mark。",
      "answerHandling": "不寫一般 paparazzi 論文，只保留兩個指定 comparator events。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "記者把本週多宗名人與攝影記者衝突列為共同新聞主題。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它說明 Bernie、Donna 和 Mark 三個分支為何放在同一節目，但沒有判定每宗事件責任。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 10 只需簡述兩宗 similar incidents，不需加入泛論；“violent” 也不能自動套用到 Mark。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫一般 paparazzi 論文，只保留兩個指定 comparator events。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-violent-incidents-involving-celebrities-and-paparazzi",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 1,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-bernie-lee-is-still-recovering",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "Bernie Lee is still recovering…",
      "exactPhrase": "“TV actor Bernie Lee is still recovering from one incident he had with a photographer”",
      "normalizedPhrase": "tv actor bernie lee is still recovering from one incident he had with a photographer",
      "translation": "「電視演員 Bernie Lee 仍在從一宗與攝影記者有關的事件中康復。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-bernie-lee-is-still-recovering",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／相似名人事件引介",
      "decision": "合併寫入",
      "explanation": "Bernie Lee 曾在攝影記者事件中受傷，當時仍在康復。",
      "usefulness": "它確立其中一宗 required similar incident 的名人身分和受傷性質。",
      "rationale": "“recovering” 需與相機割傷鼻子的具體經過合併，單獨寫會過於籠統。",
      "answerHandling": "可寫 *Actor Bernie Lee was injured when a photographer pushed a camera into his face and cut his nose.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Bernie Lee 曾在攝影記者事件中受傷，當時仍在康復。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它確立其中一宗 required similar incident 的名人身分和受傷性質。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "“recovering” 需與相機割傷鼻子的具體經過合併，單獨寫會過於籠統。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可寫 *Actor Bernie Lee was injured when a photographer pushed a camera into his face and cut his nose.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-bernie-lee-is-still-recovering",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 2,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-a-quiet-meal-in-south-london",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "a quiet meal … in South London",
      "exactPhrase": "“while he and his wife were trying to enjoy a quiet meal in a seafood restaurant in South London”",
      "normalizedPhrase": "while he and his wife were trying to enjoy a quiet meal in a seafood restaurant in south london",
      "translation": "「當時他與妻子正在倫敦南部一間海鮮餐廳安靜用膳。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-a-quiet-meal-in-south-london",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／Bernie 事件背景",
      "decision": "不寫入答案",
      "explanation": "事件發生在 Bernie 與妻子於 South London 餐廳用膳期間。",
      "usefulness": "它增加場景和私隱侵擾背景，但不是官方核對要求的核心 comparator meaning。",
      "rationale": "Task 10 只要求 briefly describing similar incidents；保留地點、餐廳種類和妻子會削弱 word efficiency。",
      "answerHandling": "省略，集中於攝影記者相機割傷鼻子。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "事件發生在 Bernie 與妻子於 South London 餐廳用膳期間。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它增加場景和私隱侵擾背景，但不是官方核對要求的核心 comparator meaning。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 10 只要求 briefly describing similar incidents；保留地點、餐廳種類和妻子會削弱 word efficiency。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "省略，集中於攝影記者相機割傷鼻子。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-a-quiet-meal-in-south-london",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 3,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-had-just-finished-our-meal",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "had just finished our meal",
      "exactPhrase": "“we had just finished our meal”",
      "normalizedPhrase": "we had just finished our meal",
      "translation": "「我們剛吃完飯。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-had-just-finished-our-meal",
      "tasks": [
        "C"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／事件前景",
      "decision": "不寫入答案",
      "explanation": "攝影記者進入餐廳前，Bernie 和妻子剛用餐完畢。",
      "usefulness": "它只標示故事順序，沒有新增傷害、攝影記者行為或後果。",
      "rationale": "刪去後 comparator 的完整核心鏈仍是「攝影記者把相機推向面部→割傷鼻子」。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "攝影記者進入餐廳前，Bernie 和妻子剛用餐完畢。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它只標示故事順序，沒有新增傷害、攝影記者行為或後果。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "刪去後 comparator 的完整核心鏈仍是「攝影記者把相機推向面部→割傷鼻子」。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-had-just-finished-our-meal",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 4,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-in-runs-this-photographer",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "in runs this photographer…",
      "exactPhrase": "“in runs this photographer and starts to take pictures”",
      "normalizedPhrase": "in runs this photographer and starts to take pictures",
      "translation": "「一名攝影記者衝進來開始拍照。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-in-runs-this-photographer",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／Bernie 事件前因",
      "decision": "只保留結論",
      "explanation": "攝影記者突然進入餐廳並拍攝 Bernie。",
      "usefulness": "它顯示事件由侵入式拍攝開始，但官方 comparator point 只需保留造成傷害的核心行為。",
      "rationale": "逐步敘事會超出 “briefly”；可只保留攝影記者主動接近和相機造成傷害的結論。",
      "answerHandling": "如需連接，可壓縮成 *A photographer approached Bernie and pushed a camera into his face…*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "攝影記者突然進入餐廳並拍攝 Bernie。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它顯示事件由侵入式拍攝開始，但官方 comparator point 只需保留造成傷害的核心行為。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "逐步敘事會超出 “briefly”；可只保留攝影記者主動接近和相機造成傷害的結論。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "如需連接，可壓縮成 *A photographer approached Bernie and pushed a camera into his face…*"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": true,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-in-runs-this-photographer",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 5,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-tried-to-make-man-leave",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "tried to make the man leave",
      "exactPhrase": "“I tried… tried to make the man leave”",
      "normalizedPhrase": "i tried tried to make the man leave",
      "translation": "「我嘗試叫那人離開。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-tried-to-make-man-leave",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／Bernie 的回應",
      "decision": "不寫入答案",
      "explanation": "Bernie 在受傷前曾要求攝影記者離開。",
      "usefulness": "它提供爭執前因，但不屬指定的 nose-cut comparator point。",
      "rationale": "刪去後仍可準確說明攝影記者相機造成傷害；加入會令短段落過細。",
      "answerHandling": "省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Bernie 在受傷前曾要求攝影記者離開。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它提供爭執前因，但不屬指定的 nose-cut comparator point。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "刪去後仍可準確說明攝影記者相機造成傷害；加入會令短段落過細。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-tried-to-make-man-leave",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 6,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-pushed-camera-into-my-face",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "pushed the camera into my face",
      "exactPhrase": "“he pushed the camera into my face”",
      "normalizedPhrase": "he pushed the camera into my face",
      "translation": "「他把相機推向我的臉。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-pushed-camera-into-my-face",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／Bernie 事件核心行為",
      "decision": "合併寫入",
      "explanation": "Bernie 說攝影記者把相機推向他的臉部。",
      "usefulness": "它是鼻子被割傷的直接行為原因，亦顯示名人也可能受攝影記者傷害。",
      "rationale": "必須與 cut nose 結果和 Bernie attribution 合併，否則只剩動作而沒有 comparator outcome。",
      "answerHandling": "寫 *Bernie Lee said a photographer pushed a camera into his face, cutting his nose.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Bernie 說攝影記者把相機推向他的臉部。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是鼻子被割傷的直接行為原因，亦顯示名人也可能受攝影記者傷害。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "必須與 cut nose 結果和 Bernie attribution 合併，否則只剩動作而沒有 comparator outcome。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *Bernie Lee said a photographer pushed a camera into his face, cutting his nose.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-pushed-camera-into-my-face",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 7,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-cuts-my-nose-with-camera",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "cuts my nose with the camera",
      "exactPhrase": "“he cuts my nose with the camera”",
      "normalizedPhrase": "he cuts my nose with the camera",
      "translation": "「相機割傷了我的鼻子。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-cuts-my-nose-with-camera",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／Bernie 受傷結果",
      "decision": "合併寫入",
      "explanation": "相機接觸令 Bernie 鼻子受傷。",
      "usefulness": "它是官方核對明確要求的 Bernie Lee comparator fact。",
      "rationale": "結果需與攝影記者行為和人物姓名合併，才是一個完整、可理解的相似事件。",
      "answerHandling": "與上一句合成 *a photographer’s camera cut actor Bernie Lee’s nose.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "相機接觸令 Bernie 鼻子受傷。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是官方核對明確要求的 Bernie Lee comparator fact。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "結果需與攝影記者行為和人物姓名合併，才是一個完整、可理解的相似事件。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "與上一句合成 *a photographer’s camera cut actor Bernie Lee’s nose.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-cuts-my-nose-with-camera",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 8,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-photo-shoot-next-day-i-had-to-cancel",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "photo shoot the next day I had to cancel",
      "exactPhrase": "“I had a photo shoot the next day I had to cancel.”",
      "normalizedPhrase": "i had a photo shoot the next day i had to cancel",
      "translation": "「我被迫取消翌日的拍攝工作。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-photo-shoot-next-day-i-had-to-cancel",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／Bernie 事件後果",
      "decision": "不寫入答案",
      "explanation": "鼻傷影響 Bernie 翌日的工作。",
      "usefulness": "它顯示傷勢有實際後果，但不是官方 comparator point 的必要部分。",
      "rationale": "Task 10 要 briefly describe；鼻子被相機割傷已完整表達事件，取消工作可刪而不失核心意思。",
      "answerHandling": "省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "鼻傷影響 Bernie 翌日的工作。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它顯示傷勢有實際後果，但不是官方 comparator point 的必要部分。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 10 要 briefly describe；鼻子被相機割傷已完整表達事件，取消工作可刪而不失核心意思。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": true,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-photo-shoot-next-day-i-had-to-cancel",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 9,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-increasingly-concerned",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "increasingly concerned…",
      "exactPhrase": "“We are becoming increasingly concerned about how photographers conduct themselves.”",
      "normalizedPhrase": "we are becoming increasingly concerned about how photographers conduct themselves",
      "translation": "「警方愈來愈關注攝影記者的行為。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-increasingly-concerned",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／警方整體關注",
      "decision": "只用來判斷證據狀態",
      "explanation": "Police Sergeant Arnold Williams 代表警方表達對攝影記者行為的增加關注。",
      "usefulness": "它給 Donna Rae 案例提供官方脈絡，但沒有自行描述她被跟蹤或求助的具體事件。",
      "rationale": "Task 10 不要求評論 paparazzi 整體問題；警方語句主要支持 comparator 不是孤立虛構。",
      "answerHandling": "不需寫一般警方政策，直接交代 Donna 被跟蹤和求助。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Police Sergeant Arnold Williams 代表警方表達對攝影記者行為的增加關注。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它給 Donna Rae 案例提供官方脈絡，但沒有自行描述她被跟蹤或求助的具體事件。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 10 不要求評論 paparazzi 整體問題；警方語句主要支持 comparator 不是孤立虛構。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不需寫一般警方政策，直接交代 Donna 被跟蹤和求助。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-increasingly-concerned",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 10,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-particularly-around-celebrities",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "Particularly around celebrities.",
      "exactPhrase": "“Particularly around celebrities.”",
      "normalizedPhrase": "particularly around celebrities",
      "translation": "「尤其是他們在名人身邊時的行為。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-particularly-around-celebrities",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／警方關注範圍",
      "decision": "只用來判斷證據狀態",
      "explanation": "警方關注特別針對攝影記者如何對待名人。",
      "usefulness": "它把一般 conduct concern 限定到與 Task 10 相似的 celebrity context。",
      "rationale": "這是上一句的範圍補語，沒有獨立事件內容；寫入會令文章轉成泛論。",
      "answerHandling": "省略一般化句子，保留具體名人案例。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "警方關注特別針對攝影記者如何對待名人。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它把一般 conduct concern 限定到與 Task 10 相似的 celebrity context。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "這是上一句的範圍補語，沒有獨立事件內容；寫入會令文章轉成泛論。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "省略一般化句子，保留具體名人案例。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-particularly-around-celebrities",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 11,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-some-feel-vulnerable",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "Some feel vulnerable.",
      "exactPhrase": "“Some feel vulnerable.”",
      "normalizedPhrase": "some feel vulnerable",
      "translation": "「部分名人感到容易受傷害。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-some-feel-vulnerable",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／一般影響",
      "decision": "只保留結論",
      "explanation": "警員概括部分名人面對攝影記者時感到不安全。",
      "usefulness": "它引出 Donna Rae 的具體例子。",
      "rationale": "一般化結論沒有指定人、行為或結果；Task 10 應以 Donna 被跟蹤和求助保護來具體化。",
      "answerHandling": "不另寫 *some celebrities feel vulnerable*；直接用 Donna 的事件保留此核心意思。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "警員概括部分名人面對攝影記者時感到不安全。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它引出 Donna Rae 的具體例子。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "一般化結論沒有指定人、行為或結果；Task 10 應以 Donna 被跟蹤和求助保護來具體化。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不另寫 *some celebrities feel vulnerable*；直接用 Donna 的事件保留此核心意思。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": true,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-some-feel-vulnerable",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 12,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-donna-rae-felt-so-threatened",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "Donna Rae … felt so threatened",
      "exactPhrase": "“The singer Donna Rae for example. The poor woman felt so threatened… so afraid.”",
      "normalizedPhrase": "the singer donna rae for example the poor woman felt so threatened so afraid",
      "translation": "「例如歌手 Donna Rae；她感到受到威脅並非常害怕。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-donna-rae-felt-so-threatened",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／相似名人事件引介",
      "decision": "合併寫入",
      "explanation": "警方以歌手 Donna Rae 作為因攝影記者而感到受威脅的例子。",
      "usefulness": "它確立第二宗 required similar incident 的人物和安全影響。",
      "rationale": "fear 要與 followed late at night、called police 和 sought protection 合併，才是完整事件。",
      "answerHandling": "可寫 *Singer Donna Rae felt threatened after being followed late at night and sought police protection.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "警方以歌手 Donna Rae 作為因攝影記者而感到受威脅的例子。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它確立第二宗 required similar incident 的人物和安全影響。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "fear 要與 followed late at night、called police 和 sought protection 合併，才是完整事件。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可寫 *Singer Donna Rae felt threatened after being followed late at night and sought police protection.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-donna-rae-felt-so-threatened",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 13,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-followed-late-at-night",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "followed late at night",
      "exactPhrase": "“she was followed late at night”",
      "normalizedPhrase": "she was followed late at night",
      "translation": "「她曾在深夜被跟蹤。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-followed-late-at-night",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／Donna 事件核心行為",
      "decision": "合併寫入",
      "explanation": "Donna 遇到的具體問題是攝影記者在深夜跟隨她。",
      "usefulness": "它是官方核對明確要求的 Donna Rae comparator fact。",
      "rationale": "行為需與人物、恐懼和求助 police protection 合併；單獨寫會缺少結果。",
      "answerHandling": "寫 *Donna Rae was followed late at night and therefore sought police protection.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Donna 遇到的具體問題是攝影記者在深夜跟隨她。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是官方核對明確要求的 Donna Rae comparator fact。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "行為需與人物、恐懼和求助 police protection 合併；單獨寫會缺少結果。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *Donna Rae was followed late at night and therefore sought police protection.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-followed-late-at-night",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 14,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-called-us-on-several-occasions",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "called us on several occasions",
      "exactPhrase": "“She has called us on several occasions.”",
      "normalizedPhrase": "she has called us on several occasions",
      "translation": "「她曾多次致電警方。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-called-us-on-several-occasions",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／Donna 的警方求助",
      "decision": "合併寫入",
      "explanation": "警員確認 Donna 不止一次聯絡警方。",
      "usefulness": "它為求助提供比 Donna 自述更具官方來源的支持，並顯示威脅並非一次短暫不安。",
      "rationale": "需與 followed late at night 和 protection reason 合併；寫出 “several occasions” 可保留次數而不誇大。",
      "answerHandling": "可壓縮為 *She contacted the police several times for protection after being followed late at night.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "警員確認 Donna 不止一次聯絡警方。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它為求助提供比 Donna 自述更具官方來源的支持，並顯示威脅並非一次短暫不安。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "需與 followed late at night 和 protection reason 合併；寫出 “several occasions” 可保留次數而不誇大。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "可壓縮為 *She contacted the police several times for protection after being followed late at night.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-called-us-on-several-occasions",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 15,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-i-had-to-call",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "I had to call.",
      "exactPhrase": "“I had to call. Had to.”",
      "normalizedPhrase": "i had to call had to",
      "translation": "「我不得不致電警方。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-i-had-to-call",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／第一人稱重複確認",
      "decision": "只用來判斷證據狀態",
      "explanation": "Donna 親自確認聯絡警方，並以重複表達迫切感。",
      "usefulness": "它與警員 “called us on several occasions” 互相印證，但沒有新增次數或原因。",
      "rationale": "no-direct-quotes 和 word-efficiency 要求刪去重複口語；警方來源已提供較完整事實。",
      "answerHandling": "不另寫這句，只保留 she contacted the police for protection。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Donna 親自確認聯絡警方，並以重複表達迫切感。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它與警員 “called us on several occasions” 互相印證，但沒有新增次數或原因。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "no-direct-quotes 和 word-efficiency 要求刪去重複口語；警方來源已提供較完整事實。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不另寫這句，只保留 she contacted the police for protection。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-i-had-to-call",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 16,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-they-make-me-so-angry",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "they make me so angry",
      "exactPhrase": "“These photographers… they make me so angry, so angry.”",
      "normalizedPhrase": "these photographers they make me so angry so angry",
      "translation": "「這些攝影記者令我非常憤怒。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-they-make-me-so-angry",
      "tasks": [
        "C"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／情緒反應",
      "decision": "不寫入答案",
      "explanation": "Donna 對攝影記者表達強烈憤怒。",
      "usefulness": "它增加受訪語氣，沒有新增被跟蹤、求助或保護的事實。",
      "rationale": "Task 10 要 briefly describe incidents；情緒重複會降低資訊密度並違反直接引語限制。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Donna 對攝影記者表達強烈憤怒。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它增加受訪語氣，沒有新增被跟蹤、求助或保護的事實。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 10 要 briefly describe incidents；情緒重複會降低資訊密度並違反直接引語限制。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-they-make-me-so-angry",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 17,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-i-felt-i-needed-protection",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "I felt I needed protection.",
      "exactPhrase": "“I called because I felt I needed protection.”",
      "normalizedPhrase": "i called because i felt i needed protection",
      "translation": "「我致電警方，因為覺得需要保護。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-i-felt-i-needed-protection",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／Donna 求助原因",
      "decision": "合併寫入",
      "explanation": "Donna 聯絡警方是為了尋求保護。",
      "usefulness": "它完成 “followed late at night → felt threatened → asked police for protection” 的 evidence chain。",
      "rationale": "單獨寫 protection 會缺少觸發事件；須與 followed late at night 合併才是完整 comparator。",
      "answerHandling": "寫 *After being followed late at night, Donna Rae asked the police for protection.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Donna 聯絡警方是為了尋求保護。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它完成 “followed late at night → felt threatened → asked police for protection” 的 evidence chain。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "單獨寫 protection 會缺少觸發事件；須與 followed late at night 合併才是完整 comparator。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *After being followed late at night, Donna Rae asked the police for protection.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-i-felt-i-needed-protection",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 18,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-frightened-to-leave-house",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "frightened to leave the house",
      "exactPhrase": "“I’m frightened to leave the house.”",
      "normalizedPhrase": "i m frightened to leave the house",
      "translation": "「我害怕離開住所。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-frightened-to-leave-house",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／Donna 事件影響",
      "decision": "只保留結論",
      "explanation": "Donna 的恐懼影響她外出。",
      "usefulness": "它具體化 “felt threatened”，但不屬官方 comparator 的最低必要內容。",
      "rationale": "brief ending 只需被跟蹤和求助保護；可由 *felt threatened* 概括此影響而不逐字重述。",
      "answerHandling": "不另寫離家影響；在完整合併句中保留 *felt threatened* 和 *sought police protection* 的結論。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Donna 的恐懼影響她外出。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它具體化 “felt threatened”，但不屬官方 comparator 的最低必要內容。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "brief ending 只需被跟蹤和求助保護；可由 *felt threatened* 概括此影響而不逐字重述。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不另寫離家影響；在完整合併句中保留 *felt threatened* 和 *sought police protection* 的結論。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": true,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-frightened-to-leave-house",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 19,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-it-s-an-outrage",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "it’s an outrage",
      "exactPhrase": "“Ah, it’s an outrage.”",
      "normalizedPhrase": "ah it s an outrage",
      "translation": "「這實在令人憤慨。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-it-s-an-outrage",
      "tasks": [
        "C"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／情緒評價",
      "decision": "不寫入答案",
      "explanation": "Donna 對整件事表示憤慨。",
      "usefulness": "它只強化受訪者情緒，沒有新增事件、原因或措施。",
      "rationale": "factual fan article 不需複製情緒感嘆；刪去後 Donna comparator chain 完整。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Donna 對整件事表示憤慨。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它只強化受訪者情緒，沒有新增事件、原因或措施。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "factual fan article 不需複製情緒感嘆；刪去後 Donna comparator chain 完整。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-it-s-an-outrage",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 20,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-seem-to-be-deliberately-making-it-look",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "seem to be deliberately making it look…",
      "exactPhrase": "“photographers seem to be deliberately making it look like celebrities are attacking them”",
      "normalizedPhrase": "photographers seem to be deliberately making it look like celebrities are attacking them",
      "translation": "「攝影記者似乎刻意營造名人襲擊他們的假象。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-seem-to-be-deliberately-making-it-look",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／記者的帶保留推論",
      "decision": "只用來判斷證據狀態",
      "explanation": "節目記者以 *seem* 推測某些攝影記者可能刻意製造受襲印象。",
      "usefulness": "它提供 Mark counterclaim 的新聞框架，但不是警方結論或已證實普遍行為。",
      "rationale": "Task 10 應用具體 claim–rebuttal 回應，不應把 hedged reporter inference 提升為所有攝影記者的事實。",
      "answerHandling": "不寫一般陰謀結論；直接以 Mark 的 attributed account 反駁 Gossip Week。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "節目記者以 *seem* 推測某些攝影記者可能刻意製造受襲印象。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它提供 Mark counterclaim 的新聞框架，但不是警方結論或已證實普遍行為。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 10 應用具體 claim–rebuttal 回應，不應把 hedged reporter inference 提升為所有攝影記者的事實。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不寫一般陰謀結論；直接以 Mark 的 attributed account 反駁 Gossip Week。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-seem-to-be-deliberately-making-it-look",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 21,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-recent-case-of-mark-nelson",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "recent case of Mark Nelson…",
      "exactPhrase": "“the recent case of Mark Nelson from the pop band Bubblegum”",
      "normalizedPhrase": "the recent case of mark nelson from the pop band bubblegum",
      "translation": "「最近 Bubblegum 成員 Mark Nelson 的事件。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-recent-case-of-mark-nelson",
      "tasks": [
        "C"
      ],
      "type": 5,
      "evidenceType": "Instruction, update, correction or decision-changing clue",
      "typeLabel": "5 提示／Mark 訪問路線",
      "decision": "只作指路",
      "explanation": "記者把討論轉回 Mark 的事件並引出他的直接 account。",
      "usefulness": "它標示下一個 speaker turn 是 Mark 本人的版本，不是記者繼續敘述。",
      "rationale": "轉場句沒有新日期、地點或行為；歌迷亦已知道 Mark 所屬樂隊。",
      "answerHandling": "省略轉場和 shared knowledge，直接以 *Mark said…* 引出反駁。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "記者把討論轉回 Mark 的事件並引出他的直接 account。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它標示下一個 speaker turn 是 Mark 本人的版本，不是記者繼續敘述。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "轉場句沒有新日期、地點或行為；歌迷亦已知道 Mark 所屬樂隊。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "省略轉場和 shared knowledge，直接以 *Mark said…* 引出反駁。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "instruction-or-update"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-recent-case-of-mark-nelson",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 22,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-it-was-shockin",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "It was shockin’.",
      "exactPhrase": "“It was shockin’.”",
      "normalizedPhrase": "it was shockin",
      "translation": "「事情令人震驚。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-it-was-shockin",
      "tasks": [
        "C"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／Mark 的情緒反應",
      "decision": "不寫入答案",
      "explanation": "Mark 對事件表示震驚。",
      "usefulness": "它只建立受訪語氣，沒有事件事實。",
      "rationale": "Task 10 要 factual 且不可直接引語；情緒評價不能取代具體 counterclaim。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Mark 對事件表示震驚。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它只建立受訪語氣，沒有事件事實。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Task 10 要 factual 且不可直接引語；情緒評價不能取代具體 counterclaim。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": true,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-it-was-shockin",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 23,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-walkin-near-my-home",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "walkin’ near my home",
      "exactPhrase": "“I was just walkin’ near my home”",
      "normalizedPhrase": "i was just walkin near my home",
      "translation": "「我當時正在住所附近步行。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-walkin-near-my-home",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／事件簡介行為",
      "decision": "合併寫入",
      "explanation": "Mark 說事件發生時他正走近自己的住所。",
      "usefulness": "它是官方 brief summary 所需內容，並與 Notting Hill 地點相配。",
      "rationale": "必須與 13 March、Notting Hill 和 mobile conversation 合併才形成完整開場；仍要標明來自 Mark account。",
      "answerHandling": "寫 *On 13 March, Mark was walking near his home in Notting Hill while talking to his girlfriend on his mobile phone.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Mark 說事件發生時他正走近自己的住所。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是官方 brief summary 所需內容，並與 Notting Hill 地點相配。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "必須與 13 March、Notting Hill 和 mobile conversation 合併才形成完整開場；仍要標明來自 Mark account。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *On 13 March, Mark was walking near his home in Notting Hill while talking to his girlfriend on his mobile phone.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-walkin-near-my-home",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 24,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-chat-to-my-girlfriend-on-my-mobile",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "chat to my girlfriend on my mobile",
      "exactPhrase": "“havin’ a bit of a chat to my girlfriend on my mobile”",
      "normalizedPhrase": "havin a bit of a chat to my girlfriend on my mobile",
      "translation": "「我正在用手機與女友聊天。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-chat-to-my-girlfriend-on-my-mobile",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／事件簡介行為",
      "decision": "合併寫入",
      "explanation": "Mark 走路時正用手機與女友通話。",
      "usefulness": "它完成官方 summary 的第四項內容，說明他當時的活動。",
      "rationale": "單獨寫會缺少日期、地點和 walking context；與前一單位合併最精簡。",
      "answerHandling": "與 walking near home 放在同一句，不保留口語縮寫。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Mark 走路時正用手機與女友通話。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它完成官方 summary 的第四項內容，說明他當時的活動。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "單獨寫會缺少日期、地點和 walking context；與前一單位合併最精簡。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "與 walking near home 放在同一句，不保留口語縮寫。"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-chat-to-my-girlfriend-on-my-mobile",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 25,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-right-into-my-face",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "right into my face…",
      "exactPhrase": "“this photographer comes up right into my face with his big camera flashin’ away”",
      "normalizedPhrase": "this photographer comes up right into my face with his big camera flashin away",
      "translation": "「攝影記者把閃光的大相機貼近我的臉拍攝。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-right-into-my-face",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／Mark account 的前因",
      "decision": "只用來判斷證據狀態",
      "explanation": "Mark 說 Ruari 主動近距離拍攝他。",
      "usefulness": "它與 Ruari 承認走過去拍照部分相符，亦解釋 Mark 為何注意到攝影記者。",
      "rationale": "官方 claim–rebuttal 重點是跌倒原因和後續行為；相機大小、閃光等細節可刪而不失 required meaning。",
      "answerHandling": "不另寫；直接進入 photographer walking backwards and falling 的反駁。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Mark 說 Ruari 主動近距離拍攝他。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它與 Ruari 承認走過去拍照部分相符，亦解釋 Mark 為何注意到攝影記者。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "官方 claim–rebuttal 重點是跌倒原因和後續行為；相機大小、閃光等細節可刪而不失 required meaning。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不另寫；直接進入 photographer walking backwards and falling 的反駁。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-right-into-my-face",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 26,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-he-falls-over",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "he falls over",
      "exactPhrase": "“Then before I know it — whhaammm! — he falls over.”",
      "normalizedPhrase": "then before i know it whhaammm he falls over",
      "translation": "「接着他突然跌倒。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-he-falls-over",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／Mark 的跌倒版本",
      "decision": "合併寫入",
      "explanation": "Mark 說攝影記者是跌倒，而非被他推倒。",
      "usefulness": "它是第一組 push claim 的核心 counterclaim outcome。",
      "rationale": "必須與 walking backwards／not looking 的原因和 Mark attribution 合併；聲效和直接引語要刪除。",
      "answerHandling": "寫 *Mark said the photographer fell while walking backwards and taking pictures.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Mark 說攝影記者是跌倒，而非被他推倒。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是第一組 push claim 的核心 counterclaim outcome。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "必須與 walking backwards／not looking 的原因和 Mark attribution 合併；聲效和直接引語要刪除。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *Mark said the photographer fell while walking backwards and taking pictures.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-he-falls-over",
      "routeTo": "gossip-week",
      "returnTo": "2015-data-uk-news-transcript-he-falls-over",
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 27,
      "routeDestinationEvidence": "2015-data-gossip-week-pushed-me-over",
      "routeReason": "Compare Mark’s account with the already-read attributed Gossip Week allegation.",
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-total-idiot",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "Total idiot.",
      "exactPhrase": "“Total idiot.”",
      "normalizedPhrase": "total idiot",
      "translation": "「真是個大笨蛋。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-total-idiot",
      "tasks": [
        "C"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／侮辱性旁白",
      "decision": "不寫入答案",
      "explanation": "Mark 對攝影記者作人身侮辱。",
      "usefulness": "它表達情緒，沒有新增跌倒原因或反駁證據。",
      "rationale": "factual article 不能複製侮辱性語言；保留會令文章重新變成 “he said, she said”。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Mark 對攝影記者作人身侮辱。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它表達情緒，沒有新增跌倒原因或反駁證據。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "factual article 不能複製侮辱性語言；保留會令文章重新變成 “he said, she said”。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-total-idiot",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 28,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-wasn-t-looking-walkin-backwards",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "Wasn’t looking. Walkin’ backwards…",
      "exactPhrase": "“Wasn’t looking. Walkin’ backwards takin’ pictures like that”",
      "normalizedPhrase": "wasn t looking walkin backwards takin pictures like that",
      "translation": "「他沒有看路，一邊倒後行一邊拍照。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-wasn-t-looking-walkin-backwards",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／跌倒原因反駁",
      "decision": "合併寫入",
      "explanation": "Mark 把 Ruari 跌倒歸因於倒後行、拍照和沒有看路。",
      "usefulness": "它直接反駁 “Mark pushed him over”，亦是官方核對要求的 counterclaim。",
      "rationale": "三項行為共同構成跌倒原因，不能只保留 “fell” 而刪除因果；同時必須標明是 Mark account。",
      "answerHandling": "寫 *According to Mark, King fell because he was walking backwards and taking pictures without looking where he was going.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Mark 把 Ruari 跌倒歸因於倒後行、拍照和沒有看路。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它直接反駁 “Mark pushed him over”，亦是官方核對要求的 counterclaim。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "三項行為共同構成跌倒原因，不能只保留 “fell” 而刪除因果；同時必須標明是 Mark account。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *According to Mark, King fell because he was walking backwards and taking pictures without looking where he was going.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-wasn-t-looking-walkin-backwards",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 29,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-of-course-he-s-goin-to-trip-over",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "of course, he’s goin’ to trip over",
      "exactPhrase": "“of course, he’s goin’ to trip over”",
      "normalizedPhrase": "of course he s goin to trip over",
      "translation": "「這樣當然會絆倒。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-of-course-he-s-goin-to-trip-over",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／Mark 的因果結論",
      "decision": "只保留結論",
      "explanation": "Mark 認為 Ruari 的倒後行和不看路自然導致跌倒。",
      "usefulness": "它把 walking-backwards evidence 連到 fell-over counterclaim。",
      "rationale": "“of course” 是 Mark 的強烈推論，不是獨立事故調查；保留因果核心並維持 attribution 即可。",
      "answerHandling": "與前一單位合併為 *Mark said King tripped while walking backwards and taking photographs.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Mark 認為 Ruari 的倒後行和不看路自然導致跌倒。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它把 walking-backwards evidence 連到 fell-over counterclaim。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "“of course” 是 Mark 的強烈推論，不是獨立事故調查；保留因果核心並維持 attribution 即可。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "與前一單位合併為 *Mark said King tripped while walking backwards and taking photographs.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": true,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-of-course-he-s-goin-to-trip-over",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 30,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-try-to-help-him-up",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "try … to help him up",
      "exactPhrase": "“I try to do the right thing… to help him up.”",
      "normalizedPhrase": "i try to do the right thing to help him up",
      "translation": "「我嘗試扶他起來。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-try-to-help-him-up",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／Mark 扶助反駁",
      "decision": "合併寫入",
      "explanation": "Mark 說 Ruari 跌倒後，他嘗試伸手扶起對方。",
      "usefulness": "它是第一組 required counterclaim 的第二部分，反駁 Mark 主動傷人的形象。",
      "rationale": "必須與 fell/walking-backwards chain 和 Mark attribution 合併；“do the right thing” 自我評價可刪。",
      "answerHandling": "寫 *He also said that he tried to help King to his feet.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Mark 說 Ruari 跌倒後，他嘗試伸手扶起對方。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是第一組 required counterclaim 的第二部分，反駁 Mark 主動傷人的形象。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "必須與 fell/walking-backwards chain 和 Mark attribution 合併；“do the right thing” 自我評價可刪。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *He also said that he tried to help King to his feet.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-try-to-help-him-up",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 31,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-sayin-i-pushed-him",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "sayin’ I pushed him",
      "exactPhrase": "“he starts shoutin’ at me… and sayin’ I pushed him”",
      "normalizedPhrase": "he starts shoutin at me and sayin i pushed him",
      "translation": "「他開始大叫，指稱是我推倒他。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-sayin-i-pushed-him",
      "tasks": [
        "C"
      ],
      "type": 4,
      "evidenceType": "Semantic relevance, tone, purpose or relationship",
      "typeLabel": "4 補充／Mark 轉述指控",
      "decision": "只用來判斷證據狀態",
      "explanation": "Mark 表示 Ruari 跌倒後當場指控他推人。",
      "usefulness": "它從 Mark account 內再次確認 push allegation 的存在，但不證明 allegation 真偽。",
      "rationale": "Gossip Week／Ruari 已直接提供同一指控；這項二手重述沒有新增 required meaning。",
      "answerHandling": "不另寫 shouting；用 Gossip Week 作主要 claim source，再放 Mark counterclaim。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Mark 表示 Ruari 跌倒後當場指控他推人。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它從 Mark account 內再次確認 push allegation 的存在，但不證明 allegation 真偽。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "Gossip Week／Ruari 已直接提供同一指控；這項二手重述沒有新增 required meaning。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "不另寫 shouting；用 Gossip Week 作主要 claim source，再放 Mark counterclaim。"
        }
      ],
      "provisional": true,
      "confirmed": false,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "semantic-relevance"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-sayin-i-pushed-him",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 32,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-back-on-his-feet",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "back on his feet",
      "exactPhrase": "“he’s back on his feet”",
      "normalizedPhrase": "he s back on his feet",
      "translation": "「他重新站了起來。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-back-on-his-feet",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／不能走路指控的反駁",
      "decision": "合併寫入",
      "explanation": "Mark 說 Ruari 很快站起來。",
      "usefulness": "它直接反駁 Ruari 聲稱腿痛至不能走路。",
      "rationale": "單純站起仍可與受傷並存；需與 running around and taking pictures 合併，才形成較完整的 equivalent rebuttal。",
      "answerHandling": "寫 *Mark said King got back on his feet and continued moving around taking photographs.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Mark 說 Ruari 很快站起來。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它直接反駁 Ruari 聲稱腿痛至不能走路。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "單純站起仍可與受傷並存；需與 running around and taking pictures 合併，才形成較完整的 equivalent rebuttal。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *Mark said King got back on his feet and continued moving around taking photographs.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-back-on-his-feet",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 33,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-runnin-around-and-takin-pictures",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "runnin’ around and takin’ pictures…",
      "exactPhrase": "“runnin’ around and takin’ pictures of me again”",
      "normalizedPhrase": "runnin around and takin pictures of me again",
      "translation": "「他又四處走動並繼續替我拍照。」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-runnin-around-and-takin-pictures",
      "tasks": [
        "C"
      ],
      "type": 3,
      "evidenceType": "Task C usable content",
      "typeLabel": "3 Task 3／嚴重傷勢指控的行為反駁",
      "decision": "合併寫入",
      "explanation": "Mark 說 Ruari 跌倒後仍能走動並繼續工作。",
      "usefulness": "它是 “seriously injured／can’t walk” claim 的具體 counter-evidence。",
      "rationale": "必須與 got up 和原 claim 配對；也應保留 “Mark said” 而非宣稱客觀證實無傷。",
      "answerHandling": "寫 *However, Mark said King immediately got up and continued taking photographs.*",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Mark 說 Ruari 跌倒後仍能走動並繼續工作。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它是 “seriously injured／can’t walk” claim 的具體 counter-evidence。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "必須與 got up 和原 claim 配對；也應保留 “Mark said” 而非宣稱客觀證實無傷。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "寫 *However, Mark said King immediately got up and continued taking photographs.*"
        }
      ],
      "provisional": false,
      "confirmed": true,
      "laterUpdate": false,
      "replacesEarlierInformation": false,
      "addToBank": true,
      "paraphraseRequired": true,
      "supports": [
        "content"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-runnin-around-and-takin-pictures",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 34,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-unbelievable",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": null,
      "heading": "Unbelievable!",
      "exactPhrase": "“Unbelievable!”",
      "normalizedPhrase": "unbelievable",
      "translation": "「難以置信！」",
      "primaryLabel": "Excerpt",
      "targetKind": "text",
      "sentenceId": "2015-data-uk-news-transcript-unbelievable",
      "tasks": [
        "C"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／Mark 的情緒結語",
      "decision": "不寫入答案",
      "explanation": "Mark 對 Ruari 的指控和後續行為表示憤怒／驚訝。",
      "usefulness": "它只完成口語訪問的情緒，不新增 counterclaim。",
      "rationale": "factual article 和 no-direct-quotes rule 都要求刪除感嘆；完整行為反駁已在前兩單位。",
      "answerHandling": "完全省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "Mark 對 Ruari 的指控和後續行為表示憤怒／驚訝。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它只完成口語訪問的情緒，不新增 counterclaim。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "factual article 和 no-direct-quotes rule 都要求刪除感嘆；完整行為反駁已在前兩單位。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "完全省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-unbelievable",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 35,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-uk-news-transcript-final-page-furniture",
      "sourceId": "uk-news-transcript",
      "printedPage": 10,
      "readerPage": 10,
      "sectionSelector": "#page-10 .bubble-transcript",
      "scopeSelector": "#page-10 .bubble-transcript",
      "targetSelector": "#page-10 .source-end",
      "heading": "Visual element: final-page furniture",
      "exactPhrase": "The page ends with “THIS IS THE LAST PAGE OF THE PART B2 DATA FILE”, a source-acknowledgement notice, the exam code and page number.",
      "normalizedPhrase": "the page ends with this is the last page of the part b2 data file a source acknowledgement notice the exam code and page number",
      "translation": "頁末印有「這是 B2 資料檔最後一頁」、資料來源鳴謝說明、試卷編號和頁碼。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-uk-news-transcript-final-page-furniture",
      "tasks": [
        "C"
      ],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／資料檔頁面標記",
      "decision": "不寫入答案",
      "explanation": "這些文字標示資料檔結束及日後鳴謝安排。",
      "usefulness": "它只管理試卷版面和出版資訊，沒有事件或 task content。",
      "rationale": "刪去後全部 Mark、Donna 和 Bernie 證據仍完整；試卷 footer 不能成為文章內容。",
      "answerHandling": "全部省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "這些文字標示資料檔結束及日後鳴謝安排。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它只管理試卷版面和出版資訊，沒有事件或 task content。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "刪去後全部 Mark、Donna 和 Bernie 證據仍完整；試卷 footer 不能成為文章內容。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "全部省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": true,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-uk-news-transcript-final-page-furniture",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 8,
      "sourceUnitOrder": 36,
      "sequenceTask": "C"
    },
    {
      "id": "2015-data-data-file-footer-repeated-data-file-footer",
      "sourceId": "data-file-footer",
      "printedPage": "1-10",
      "readerPage": "1-10",
      "sectionSelector": ".paper-page[data-kind=\"data\"]",
      "scopeSelector": "#page-10 .source-end",
      "targetSelector": ".paper-page[data-kind=\"data\"] > header",
      "heading": "Visual element: repeated Data File footer",
      "exactPhrase": "PDF 1–9 repeatedly show the exam code, Data File page number and “Go on to the next page”.",
      "normalizedPhrase": "pdf 1 9 repeatedly show the exam code data file page number and go on to the next page",
      "translation": "第 1–9 頁重複顯示試卷編號、資料檔頁碼及「翻到下一頁」。",
      "primaryLabel": "Visual observation",
      "targetKind": "visual",
      "sentenceId": "2015-data-data-file-footer-repeated-data-file-footer",
      "tasks": [],
      "type": 6,
      "evidenceType": "Noise, distraction, rejected suggestion or unusable material",
      "typeLabel": "6 排除／重複頁面家具",
      "decision": "不寫入答案",
      "explanation": "這些元素識別試卷和頁序，並提示翻頁。",
      "usefulness": "它們幫助核對來源邊界，不提供 Bubblegum、Peak 或新聞事件內容。",
      "rationale": "相同功能在多頁重複，可按 manual 作一個 grouped furniture unit；任何一項都不是候選答案證據。",
      "answerHandling": "三份答案均省略。",
      "analysis": [
        {
          "label": "這句在說甚麼",
          "text": "這些元素識別試卷和頁序，並提示翻頁。"
        },
        {
          "label": "這句有甚麼用",
          "text": "它們幫助核對來源邊界，不提供 Bubblegum、Peak 或新聞事件內容。"
        },
        {
          "label": "為甚麼採用這個作答決定",
          "text": "相同功能在多頁重複，可按 manual 作一個 grouped furniture unit；任何一項都不是候選答案證據。"
        },
        {
          "label": "答案可以怎樣處理",
          "text": "三份答案均省略。"
        }
      ],
      "provisional": false,
      "confirmed": false,
      "laterUpdate": true,
      "replacesEarlierInformation": false,
      "addToBank": false,
      "paraphraseRequired": false,
      "supports": [
        "rejection"
      ],
      "originatingStepId": "2015-data-data-file-footer-repeated-data-file-footer",
      "routeTo": null,
      "returnTo": null,
      "classificationRevision": null,
      "prerequisite": null,
      "sourceOrder": 9,
      "sourceUnitOrder": 0,
      "sequenceTask": ""
    }
  ],
  "storageKey": "edmund-paper3-2015-b2-stage4-v1",
  "legacyVersions": [
    "2015-b2-stage4-v1"
  ],
  "routeSpecVersion": "1.2.0",
  "routeSpecSha256": "7490978073c34ebbcc6b3be341f7a0039c0f80158f56bb1906d6ef38cfb29704",
  "sourceRunOrder": [
    "ultimatum-information",
    "bubblegum-myface",
    "anca-email",
    "hket-article",
    "equipment-email",
    "skype-chat",
    "gossip-week",
    "uk-news-transcript",
    "data-file-footer"
  ],
  "podcastReviews": [
    {
      "id": "2015-stage4-review-podcast-merchandise",
      "fieldId": "3-4",
      "field": "Merchandise / Souvenirs for Asian Tour",
      "phase": "A",
      "afterSource": "bubblegum-myface",
      "precedingSourceSet": [
        "ultimatum-information",
        "bubblegum-myface"
      ],
      "followingSourceSet": [
        "anca-email",
        "hket-article",
        "equipment-email",
        "skype-chat",
        "gossip-week",
        "uk-news-transcript",
        "data-file-footer"
      ],
      "boundaryKind": "complete Task A reading line",
      "why": "Both currently known A documents are complete; the saved/heard merchandise field now resolves quantity, deadline and final product decisions before the learner leaves Task A.",
      "projectionRule": "Project only Stage 3 cue material already heard/saved in field 3-4. Do not replay audio, move the Stage 3 cursor, or infer unheard cues.",
      "ownerApproval": "APPROVED — user authorized implementation on 2026-12-01"
    },
    {
      "id": "2015-stage4-review-podcast-video",
      "fieldId": "3-2",
      "field": "Music Video (May 19)",
      "phase": "B",
      "afterSource": "skype-chat",
      "precedingSourceSet": [
        "anca-email",
        "hket-article",
        "equipment-email",
        "skype-chat"
      ],
      "followingSourceSet": [
        "gossip-week",
        "uk-news-transcript",
        "data-file-footer"
      ],
      "boundaryKind": "complete Task B reading line",
      "why": "Every source known as B before close reading is complete, including the provisionally B Skype chat; the saved/heard video field can now be integrated before the C line begins.",
      "projectionRule": "Project only Stage 3 cue material already heard/saved in field 3-2. Do not replay audio, move the Stage 3 cursor, or infer unheard cues.",
      "ownerApproval": "APPROVED — user authorized implementation on 2026-12-01"
    }
  ],
  "migrationRegister": [
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-ultimatum-information-information-page-for-ultimatum-products",
      "newStableIds": [
        "2015-data-ultimatum-information-information-page-for-ultimatum-products"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-ultimatum-information-thank-you-for-your-interest",
      "newStableIds": [
        "2015-data-ultimatum-information-thank-you-for-your-interest"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-ultimatum-information-manufacture-a-wide-range-of-high-quality-products",
      "newStableIds": [
        "2015-data-ultimatum-information-manufacture-a-wide-range-of-high-quality-products"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-ultimatum-information-at-highly-competitive-prices",
      "newStableIds": [
        "2015-data-ultimatum-information-at-highly-competitive-prices"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-ultimatum-information-write-an-email-to-ms-daniella-wong",
      "newStableIds": [
        "2015-data-ultimatum-information-write-an-email-to-ms-daniella-wong"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-ultimatum-information-at-products-department",
      "newStableIds": [
        "2015-data-ultimatum-information-at-products-department"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-ultimatum-information-stating-which-specific-products",
      "newStableIds": [
        "2015-data-ultimatum-information-stating-which-specific-products"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-ultimatum-information-explain-what-event-or-events",
      "newStableIds": [
        "2015-data-ultimatum-information-explain-what-event-or-events"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-ultimatum-information-advise-you-on-other-possible-products",
      "newStableIds": [
        "2015-data-ultimatum-information-advise-you-on-other-possible-products"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-ultimatum-information-state-amount-you-would-like-produced",
      "newStableIds": [
        "2015-data-ultimatum-information-state-amount-you-would-like-produced"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-ultimatum-information-basic-design-features",
      "newStableIds": [
        "2015-data-ultimatum-information-basic-design-features"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-ultimatum-information-shape-material-placement",
      "newStableIds": [
        "2015-data-ultimatum-information-shape-material-placement"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-ultimatum-information-accurate-initial-estimation-of-time-and-costs",
      "newStableIds": [
        "2015-data-ultimatum-information-accurate-initial-estimation-of-time-and-costs"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-bubblegum-myface-page-identity",
      "newStableIds": [
        "2015-data-bubblegum-myface-bubblegum-myface-page-identity"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-8-days-ago",
      "newStableIds": [
        "2015-data-bubblegum-myface-8-days-ago"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-we-re-coming-to-hong-kong-and-asia-next-month",
      "newStableIds": [
        "2015-data-bubblegum-myface-we-re-coming-to-hong-kong-and-asia-next-month"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-what-kind-of-goodies-and-souvenirs-you-d-like",
      "newStableIds": [
        "2015-data-bubblegum-myface-what-kind-of-goodies-and-souvenirs-you-d-like"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-myface-interaction-legend",
      "newStableIds": [
        "2015-data-bubblegum-myface-myface-interaction-legend"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-a-selection-of-bubblegum-clothes",
      "newStableIds": [
        "2015-data-bubblegum-myface-a-selection-of-bubblegum-clothes"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-clothes-vote-counts-234-and-3",
      "newStableIds": [
        "2015-data-bubblegum-myface-clothes-vote-counts-234-and-3"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-some-lipstick-for-all-us-girl-fans",
      "newStableIds": [
        "2015-data-bubblegum-myface-some-lipstick-for-all-us-girl-fans"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-lipstick-vote-counts-5-and-677",
      "newStableIds": [
        "2015-data-bubblegum-myface-lipstick-vote-counts-5-and-677"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-bubblegum-soft-toy-animals",
      "newStableIds": [
        "2015-data-bubblegum-myface-bubblegum-soft-toy-animals"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-soft-toy-vote-counts-430-and-2",
      "newStableIds": [
        "2015-data-bubblegum-myface-soft-toy-vote-counts-430-and-2"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-let-s-have-bubblegum-tattoos",
      "newStableIds": [
        "2015-data-bubblegum-myface-let-s-have-bubblegum-tattoos"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-we-can-print-them-on-our-arms",
      "newStableIds": [
        "2015-data-bubblegum-myface-we-can-print-them-on-our-arms"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-tattoo-vote-counts-899-and-6",
      "newStableIds": [
        "2015-data-bubblegum-myface-tattoo-vote-counts-899-and-6"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-bubblegum-crisps-anyone",
      "newStableIds": [
        "2015-data-bubblegum-myface-bubblegum-crisps-anyone"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-crisps-vote-counts-1-and-145",
      "newStableIds": [
        "2015-data-bubblegum-myface-crisps-vote-counts-1-and-145"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-bubblegum-key-chains",
      "newStableIds": [
        "2015-data-bubblegum-myface-bubblegum-key-chains"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-keychain-vote-counts-567-and-6",
      "newStableIds": [
        "2015-data-bubblegum-myface-keychain-vote-counts-567-and-6"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-clothes-are-cool",
      "newStableIds": [
        "2015-data-bubblegum-myface-clothes-are-cool"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-in-different-colours",
      "newStableIds": [
        "2015-data-bubblegum-myface-in-different-colours"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-why-are-they-always-white",
      "newStableIds": [
        "2015-data-bubblegum-myface-why-are-they-always-white"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-different-colours-good-idea",
      "newStableIds": [
        "2015-data-bubblegum-myface-different-colours-good-idea"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-what-s-with-lipstick-idea",
      "newStableIds": [
        "2015-data-bubblegum-myface-what-s-with-lipstick-idea"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-bubblegum-lipstick-horrible",
      "newStableIds": [
        "2015-data-bubblegum-myface-bubblegum-lipstick-horrible"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-soft-toys-are-my-favourite-idea",
      "newStableIds": [
        "2015-data-bubblegum-myface-soft-toys-are-my-favourite-idea"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-love-teddy-bears",
      "newStableIds": [
        "2015-data-bubblegum-myface-love-teddy-bears"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-different-animals-as-well",
      "newStableIds": [
        "2015-data-bubblegum-myface-different-animals-as-well"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-also-pandas",
      "newStableIds": [
        "2015-data-bubblegum-myface-also-pandas"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-cos-bubblegum-are-coming-to-china",
      "newStableIds": [
        "2015-data-bubblegum-myface-cos-bubblegum-are-coming-to-china"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-have-bubblegum-logo",
      "newStableIds": [
        "2015-data-bubblegum-myface-have-bubblegum-logo"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-on-belly",
      "newStableIds": [
        "2015-data-bubblegum-myface-on-belly"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-i-d-also-buy-key-chains",
      "newStableIds": [
        "2015-data-bubblegum-myface-i-d-also-buy-key-chains"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-key-chains-are-cool",
      "newStableIds": [
        "2015-data-bubblegum-myface-key-chains-are-cool"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-metal",
      "newStableIds": [
        "2015-data-bubblegum-myface-metal"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-not-plastic",
      "newStableIds": [
        "2015-data-bubblegum-myface-not-plastic"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-bubblegum-myface-myface-interface-and-page-furniture",
      "newStableIds": [
        "2015-data-bubblegum-myface-myface-interface-and-page-furniture"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-anca-ma-reply-and-date",
      "newStableIds": [
        "2015-data-anca-email-anca-ma-reply-and-date"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-thank-you-for-your-enquiry",
      "newStableIds": [
        "2015-data-anca-email-thank-you-for-your-enquiry"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-still-under-discussion-with-board",
      "newStableIds": [
        "2015-data-anca-email-still-under-discussion-with-board"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-we-do-not-normally-entertain-such-requests",
      "newStableIds": [
        "2015-data-anca-email-we-do-not-normally-entertain-such-requests"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-more-information-before-reaching-our-final-decision",
      "newStableIds": [
        "2015-data-anca-email-more-information-before-reaching-our-final-decision"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-why-you-wish-to-film-here-specifically",
      "newStableIds": [
        "2015-data-anca-email-why-you-wish-to-film-here-specifically"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-how-it-would-benefit-peak-sky-deck",
      "newStableIds": [
        "2015-data-anca-email-how-it-would-benefit-peak-sky-deck"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-or-even-hong-kong-tourism-in-general",
      "newStableIds": [
        "2015-data-anca-email-or-even-hong-kong-tourism-in-general"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-another-issue-is-actual-filming",
      "newStableIds": [
        "2015-data-anca-email-another-issue-is-actual-filming"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-filming-will-be-too-disruptive-to-our-operations",
      "newStableIds": [
        "2015-data-anca-email-filming-will-be-too-disruptive-to-our-operations"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-e-g-security-issues",
      "newStableIds": [
        "2015-data-anca-email-e-g-security-issues"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-what-heavy-equipment-you-intend-to-bring",
      "newStableIds": [
        "2015-data-anca-email-what-heavy-equipment-you-intend-to-bring"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-individual-items-that-weigh-over-40kg",
      "newStableIds": [
        "2015-data-anca-email-individual-items-that-weigh-over-40kg"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-anca-ma-sign-off-and-role",
      "newStableIds": [
        "2015-data-anca-email-anca-ma-sign-off-and-role"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-original-message-boundary",
      "newStableIds": [
        "2015-data-anca-email-original-message-boundary"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-original-enquiry-header",
      "newStableIds": [
        "2015-data-anca-email-original-enquiry-header"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-blank-subject-field",
      "newStableIds": [
        "2015-data-anca-email-blank-subject-field"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-an-initial-enquiry",
      "newStableIds": [
        "2015-data-anca-email-an-initial-enquiry"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-filming-a-video-at-peak-sky-deck",
      "newStableIds": [
        "2015-data-anca-email-filming-a-video-at-peak-sky-deck"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-date-would-be-may-19",
      "newStableIds": [
        "2015-data-anca-email-date-would-be-may-19"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-anca-email-starsky-s-original-sign-off-and-role",
      "newStableIds": [
        "2015-data-anca-email-starsky-s-original-sign-off-and-role"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-article-from-hong-kong-economic-times",
      "newStableIds": [
        "2015-data-hket-article-article-from-hong-kong-economic-times"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-hong-kong-s-landmarks-still-not-on-tourist-map",
      "newStableIds": [
        "2015-data-hket-article-hong-kong-s-landmarks-still-not-on-tourist-map"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-a-survey-recently-conducted",
      "newStableIds": [
        "2015-data-hket-article-a-survey-recently-conducted"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-international-tourists-transiting-through-hong-kong-s-airport",
      "newStableIds": [
        "2015-data-hket-article-international-tourists-transiting-through-hong-kong-s-airport"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-asked-to-identify-world-famous-landmarks",
      "newStableIds": [
        "2015-data-hket-article-asked-to-identify-world-famous-landmarks"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-hong-kong-is-still-not-on-map",
      "newStableIds": [
        "2015-data-hket-article-hong-kong-is-still-not-on-map"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-results-below-speak-for-themselves",
      "newStableIds": [
        "2015-data-hket-article-results-below-speak-for-themselves"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-table-1-title",
      "newStableIds": [
        "2015-data-hket-article-table-1-title"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-table-1-column-owners",
      "newStableIds": [
        "2015-data-hket-article-table-1-column-owners"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-statue-of-liberty-recognition-row",
      "newStableIds": [
        "2015-data-hket-article-statue-of-liberty-recognition-row"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-great-wall-recognition-row",
      "newStableIds": [
        "2015-data-hket-article-great-wall-recognition-row"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-clock-tower-recognition-row",
      "newStableIds": [
        "2015-data-hket-article-clock-tower-recognition-row"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-peak-sky-deck-recognition-row",
      "newStableIds": [
        "2015-data-hket-article-peak-sky-deck-recognition-row"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-table-1-source-credit",
      "newStableIds": [
        "2015-data-hket-article-table-1-source-credit"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-spokesman-harold-tam",
      "newStableIds": [
        "2015-data-hket-article-spokesman-harold-tam"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-results-are-disappointing",
      "newStableIds": [
        "2015-data-hket-article-results-are-disappointing"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-hong-kong-does-not-have-its-own-equivalent",
      "newStableIds": [
        "2015-data-hket-article-hong-kong-does-not-have-its-own-equivalent"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-how-can-we-make-our-landmarks-known-around-world",
      "newStableIds": [
        "2015-data-hket-article-how-can-we-make-our-landmarks-known-around-world"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-why-is-it-so-important",
      "newStableIds": [
        "2015-data-hket-article-why-is-it-so-important"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-another-recent-survey-thousands-of-people",
      "newStableIds": [
        "2015-data-hket-article-another-recent-survey-thousands-of-people"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-from-usa-and-europe",
      "newStableIds": [
        "2015-data-hket-article-from-usa-and-europe"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-recently-bought-airline-tickets",
      "newStableIds": [
        "2015-data-hket-article-recently-bought-airline-tickets"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-what-they-most-enjoyed",
      "newStableIds": [
        "2015-data-hket-article-what-they-most-enjoyed"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-figure-1-title-and-population",
      "newStableIds": [
        "2015-data-hket-article-figure-1-title-and-population"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-visiting-landmarks-is-largest",
      "newStableIds": [
        "2015-data-hket-article-visiting-landmarks-is-largest"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-shopping-is-middle-sized",
      "newStableIds": [
        "2015-data-hket-article-shopping-is-middle-sized"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-relaxing-is-smallest",
      "newStableIds": [
        "2015-data-hket-article-relaxing-is-smallest"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-figure-1-has-no-printed-percentages",
      "newStableIds": [
        "2015-data-hket-article-figure-1-has-no-printed-percentages"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-hket-article-figure-1-source-credit",
      "newStableIds": [
        "2015-data-hket-article-figure-1-source-credit"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-equipment-email-equipment-email-frame",
      "newStableIds": [
        "2015-data-equipment-email-equipment-email-frame"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-equipment-email-hi-malcolm",
      "newStableIds": [
        "2015-data-equipment-email-hi-malcolm"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-equipment-email-equipment-list-for-video-shoot",
      "newStableIds": [
        "2015-data-equipment-email-equipment-list-for-video-shoot"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-equipment-email-as-you-requested",
      "newStableIds": [
        "2015-data-equipment-email-as-you-requested"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-equipment-email-equipment-table-headers",
      "newStableIds": [
        "2015-data-equipment-email-equipment-table-headers"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-equipment-email-cameras-row-6-kg",
      "newStableIds": [
        "2015-data-equipment-email-cameras-row-6-kg"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-equipment-email-camera-crane-60-kg",
      "newStableIds": [
        "2015-data-equipment-email-camera-crane-60-kg"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-equipment-email-backdrops-frame-10-kg",
      "newStableIds": [
        "2015-data-equipment-email-backdrops-frame-10-kg"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-equipment-email-costumes-10-kg",
      "newStableIds": [
        "2015-data-equipment-email-costumes-10-kg"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-equipment-email-lights-with-stands-45-kg",
      "newStableIds": [
        "2015-data-equipment-email-lights-with-stands-45-kg"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-equipment-email-make-up-box-3-kg",
      "newStableIds": [
        "2015-data-equipment-email-make-up-box-3-kg"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-equipment-email-microphone-boom-stick-4-kg",
      "newStableIds": [
        "2015-data-equipment-email-microphone-boom-stick-4-kg"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-equipment-email-looking-forward-ciao",
      "newStableIds": [
        "2015-data-equipment-email-looking-forward-ciao"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-skype-participants-and-date",
      "newStableIds": [
        "2015-data-skype-chat-skype-participants-and-date"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-did-starsky-get-in-touch",
      "newStableIds": [
        "2015-data-skype-chat-did-starsky-get-in-touch"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-they-haven-t-committed-yet",
      "newStableIds": [
        "2015-data-skype-chat-they-haven-t-committed-yet"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-i-would-have-thought",
      "newStableIds": [
        "2015-data-skype-chat-i-would-have-thought"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-you-d-imagine-they-d-be-really-keen",
      "newStableIds": [
        "2015-data-skype-chat-you-d-imagine-they-d-be-really-keen"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-reassure-them",
      "newStableIds": [
        "2015-data-skype-chat-reassure-them"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-at-statue-of-liberty-last-week",
      "newStableIds": [
        "2015-data-skype-chat-at-statue-of-liberty-last-week"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-100-extra-security-guards",
      "newStableIds": [
        "2015-data-skype-chat-100-extra-security-guards"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-all-these-fans-turning-up",
      "newStableIds": [
        "2015-data-skype-chat-all-these-fans-turning-up"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-is-that-road",
      "newStableIds": [
        "2015-data-skype-chat-is-that-road"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-not-in-hong-kong",
      "newStableIds": [
        "2015-data-skype-chat-not-in-hong-kong"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-it-ll-all-be-very-secret",
      "newStableIds": [
        "2015-data-skype-chat-it-ll-all-be-very-secret"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-no-one-will-know-apart-from-us",
      "newStableIds": [
        "2015-data-skype-chat-no-one-will-know-apart-from-us"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-no-tweets-no-facebook",
      "newStableIds": [
        "2015-data-skype-chat-no-tweets-no-facebook"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-need-to-close-peak-sky-deck",
      "newStableIds": [
        "2015-data-skype-chat-need-to-close-peak-sky-deck"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-close-off-whole-building",
      "newStableIds": [
        "2015-data-skype-chat-close-off-whole-building"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-what-we-did-in-new-york-might-be-answer",
      "newStableIds": [
        "2015-data-skype-chat-what-we-did-in-new-york-might-be-answer"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-from-midnight-after-business-hours",
      "newStableIds": [
        "2015-data-skype-chat-from-midnight-after-business-hours"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-we-can-suggest-this",
      "newStableIds": [
        "2015-data-skype-chat-we-can-suggest-this"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-only-take-six-hours",
      "newStableIds": [
        "2015-data-skype-chat-only-take-six-hours"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-wants-to-know-weight",
      "newStableIds": [
        "2015-data-skype-chat-wants-to-know-weight"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-can-you-send-me-that",
      "newStableIds": [
        "2015-data-skype-chat-can-you-send-me-that"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-i-ll-send-you-an-email-now",
      "newStableIds": [
        "2015-data-skype-chat-i-ll-send-you-an-email-now"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-is-he-really-so-violent",
      "newStableIds": [
        "2015-data-skype-chat-is-he-really-so-violent"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-don-t-believe-that-rubbish",
      "newStableIds": [
        "2015-data-skype-chat-don-t-believe-that-rubbish"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-mark-s-a-good-kid",
      "newStableIds": [
        "2015-data-skype-chat-mark-s-a-good-kid"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-gentle-as-a-lamb",
      "newStableIds": [
        "2015-data-skype-chat-gentle-as-a-lamb"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-ask-anyone-who-knows-him",
      "newStableIds": [
        "2015-data-skype-chat-ask-anyone-who-knows-him"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-never-done-anything-like-this",
      "newStableIds": [
        "2015-data-skype-chat-never-done-anything-like-this"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-that-photographer-is-a-liar",
      "newStableIds": [
        "2015-data-skype-chat-that-photographer-is-a-liar"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-i-guess-you-re-right-catch-you-later",
      "newStableIds": [
        "2015-data-skype-chat-i-guess-you-re-right-catch-you-later"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-skype-interface-and-timestamps",
      "newStableIds": [
        "2015-data-skype-chat-skype-interface-and-timestamps"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-article-from-gossip-week-magazine",
      "newStableIds": [
        "2015-data-gossip-week-article-from-gossip-week-magazine"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-nelson-leaves-his-mark",
      "newStableIds": [
        "2015-data-gossip-week-nelson-leaves-his-mark"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-mad-mark",
      "newStableIds": [
        "2015-data-gossip-week-mad-mark"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-leaves-one-of-our-photographers-in-gutter",
      "newStableIds": [
        "2015-data-gossip-week-leaves-one-of-our-photographers-in-gutter"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-along-with-his-reputation",
      "newStableIds": [
        "2015-data-gossip-week-along-with-his-reputation"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-gossip-week-byline-and-publication-time",
      "newStableIds": [
        "2015-data-gossip-week-gossip-week-byline-and-publication-time"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-mark-nelson-bubblegum",
      "newStableIds": [
        "2015-data-gossip-week-mark-nelson-bubblegum"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-something-to-chew-on",
      "newStableIds": [
        "2015-data-gossip-week-something-to-chew-on"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-according-to-ruari-king",
      "newStableIds": [
        "2015-data-gossip-week-according-to-ruari-king"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-went-for-him-like-a-vicious-animal",
      "newStableIds": [
        "2015-data-gossip-week-went-for-him-like-a-vicious-animal"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-yesterday",
      "newStableIds": [
        "2015-data-gossip-week-yesterday"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-i-was-down-in-notting-hill",
      "newStableIds": [
        "2015-data-gossip-week-i-was-down-in-notting-hill"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-taking-some-photos-of-celebrities",
      "newStableIds": [
        "2015-data-gossip-week-taking-some-photos-of-celebrities"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-went-over-to-take-his-picture",
      "newStableIds": [
        "2015-data-gossip-week-went-over-to-take-his-picture"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-he-went-crazy",
      "newStableIds": [
        "2015-data-gossip-week-he-went-crazy"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-pushed-me-over",
      "newStableIds": [
        "2015-data-gossip-week-pushed-me-over"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-gossip-week-incident-photograph",
      "newStableIds": [
        "2015-data-gossip-week-gossip-week-incident-photograph"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-after-mark-nelson-attacked-him",
      "newStableIds": [
        "2015-data-gossip-week-after-mark-nelson-attacked-him"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-latest-victim-of-celebrity-violence",
      "newStableIds": [
        "2015-data-gossip-week-latest-victim-of-celebrity-violence"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-worried-about-physical-harm",
      "newStableIds": [
        "2015-data-gossip-week-worried-about-physical-harm"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-real-serious-injuries",
      "newStableIds": [
        "2015-data-gossip-week-real-serious-injuries"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-violent-people-like-him-are-a-danger",
      "newStableIds": [
        "2015-data-gossip-week-violent-people-like-him-are-a-danger"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-honest-hard-working-people-like-myself",
      "newStableIds": [
        "2015-data-gossip-week-honest-hard-working-people-like-myself"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-my-legs-are-so-sore-that-i-can-t-walk",
      "newStableIds": [
        "2015-data-gossip-week-my-legs-are-so-sore-that-i-can-t-walk"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-extract-of-transcript",
      "newStableIds": [
        "2015-data-uk-news-transcript-extract-of-transcript"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-violent-incidents-involving-celebrities-and-paparazzi",
      "newStableIds": [
        "2015-data-uk-news-transcript-violent-incidents-involving-celebrities-and-paparazzi"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-bernie-lee-is-still-recovering",
      "newStableIds": [
        "2015-data-uk-news-transcript-bernie-lee-is-still-recovering"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-a-quiet-meal-in-south-london",
      "newStableIds": [
        "2015-data-uk-news-transcript-a-quiet-meal-in-south-london"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-had-just-finished-our-meal",
      "newStableIds": [
        "2015-data-uk-news-transcript-had-just-finished-our-meal"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-in-runs-this-photographer",
      "newStableIds": [
        "2015-data-uk-news-transcript-in-runs-this-photographer"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-tried-to-make-man-leave",
      "newStableIds": [
        "2015-data-uk-news-transcript-tried-to-make-man-leave"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-pushed-camera-into-my-face",
      "newStableIds": [
        "2015-data-uk-news-transcript-pushed-camera-into-my-face"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-cuts-my-nose-with-camera",
      "newStableIds": [
        "2015-data-uk-news-transcript-cuts-my-nose-with-camera"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-photo-shoot-next-day-i-had-to-cancel",
      "newStableIds": [
        "2015-data-uk-news-transcript-photo-shoot-next-day-i-had-to-cancel"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-increasingly-concerned",
      "newStableIds": [
        "2015-data-uk-news-transcript-increasingly-concerned"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-particularly-around-celebrities",
      "newStableIds": [
        "2015-data-uk-news-transcript-particularly-around-celebrities"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-some-feel-vulnerable",
      "newStableIds": [
        "2015-data-uk-news-transcript-some-feel-vulnerable"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-donna-rae-felt-so-threatened",
      "newStableIds": [
        "2015-data-uk-news-transcript-donna-rae-felt-so-threatened"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-followed-late-at-night",
      "newStableIds": [
        "2015-data-uk-news-transcript-followed-late-at-night"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-called-us-on-several-occasions",
      "newStableIds": [
        "2015-data-uk-news-transcript-called-us-on-several-occasions"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-i-had-to-call",
      "newStableIds": [
        "2015-data-uk-news-transcript-i-had-to-call"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-they-make-me-so-angry",
      "newStableIds": [
        "2015-data-uk-news-transcript-they-make-me-so-angry"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-i-felt-i-needed-protection",
      "newStableIds": [
        "2015-data-uk-news-transcript-i-felt-i-needed-protection"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-frightened-to-leave-house",
      "newStableIds": [
        "2015-data-uk-news-transcript-frightened-to-leave-house"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-it-s-an-outrage",
      "newStableIds": [
        "2015-data-uk-news-transcript-it-s-an-outrage"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-seem-to-be-deliberately-making-it-look",
      "newStableIds": [
        "2015-data-uk-news-transcript-seem-to-be-deliberately-making-it-look"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-recent-case-of-mark-nelson",
      "newStableIds": [
        "2015-data-uk-news-transcript-recent-case-of-mark-nelson"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-it-was-shockin",
      "newStableIds": [
        "2015-data-uk-news-transcript-it-was-shockin"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-walkin-near-my-home",
      "newStableIds": [
        "2015-data-uk-news-transcript-walkin-near-my-home"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-chat-to-my-girlfriend-on-my-mobile",
      "newStableIds": [
        "2015-data-uk-news-transcript-chat-to-my-girlfriend-on-my-mobile"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-right-into-my-face",
      "newStableIds": [
        "2015-data-uk-news-transcript-right-into-my-face"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-he-falls-over",
      "newStableIds": [
        "2015-data-uk-news-transcript-he-falls-over"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-total-idiot",
      "newStableIds": [
        "2015-data-uk-news-transcript-total-idiot"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-wasn-t-looking-walkin-backwards",
      "newStableIds": [
        "2015-data-uk-news-transcript-wasn-t-looking-walkin-backwards"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-of-course-he-s-goin-to-trip-over",
      "newStableIds": [
        "2015-data-uk-news-transcript-of-course-he-s-goin-to-trip-over"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-try-to-help-him-up",
      "newStableIds": [
        "2015-data-uk-news-transcript-try-to-help-him-up"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-sayin-i-pushed-him",
      "newStableIds": [
        "2015-data-uk-news-transcript-sayin-i-pushed-him"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-back-on-his-feet",
      "newStableIds": [
        "2015-data-uk-news-transcript-back-on-his-feet"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-runnin-around-and-takin-pictures",
      "newStableIds": [
        "2015-data-uk-news-transcript-runnin-around-and-takin-pictures"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-unbelievable",
      "newStableIds": [
        "2015-data-uk-news-transcript-unbelievable"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-uk-news-transcript-final-page-furniture",
      "newStableIds": [
        "2015-data-uk-news-transcript-final-page-furniture"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-data-file-footer-repeated-data-file-footer",
      "newStableIds": [
        "2015-data-data-file-footer-repeated-data-file-footer"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, evidence, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same authored evidence unit",
      "completedStateHandling": "Preserve by stable ID; its new display index is derived from the candidate route."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-did-starsky-get-in-touch--route-visit",
      "newStableIds": [
        "2015-data-skype-chat-did-starsky-get-in-touch--route-visit"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same backward comparison",
      "completedStateHandling": "Preserve by stable ID."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-did-starsky-get-in-touch--route-return",
      "newStableIds": [
        "2015-data-skype-chat-did-starsky-get-in-touch--route-return"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same backward comparison",
      "completedStateHandling": "Preserve by stable ID."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-wants-to-know-weight--route-visit",
      "newStableIds": [
        "2015-data-skype-chat-wants-to-know-weight--route-visit"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same backward comparison",
      "completedStateHandling": "Preserve by stable ID."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-wants-to-know-weight--route-return",
      "newStableIds": [
        "2015-data-skype-chat-wants-to-know-weight--route-return"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same backward comparison",
      "completedStateHandling": "Preserve by stable ID."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-i-ll-send-you-an-email-now--route-visit",
      "newStableIds": [
        "2015-data-skype-chat-i-ll-send-you-an-email-now--route-visit"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same backward comparison",
      "completedStateHandling": "Preserve by stable ID."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-i-ll-send-you-an-email-now--route-return",
      "newStableIds": [
        "2015-data-skype-chat-i-ll-send-you-an-email-now--route-return"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "Exact same backward comparison",
      "completedStateHandling": "Preserve by stable ID."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-is-he-really-so-violent--route-visit",
      "newStableIds": [],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "None; the old step was a forward visit to unread evidence and is prohibited.",
      "completedStateHandling": "Do not mark a replacement detour complete. Drop completed/visited structural ID; map current position/bookmark to the stable origin evidence unit."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-skype-chat-is-he-really-so-violent--route-return",
      "newStableIds": [],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "None; the old step was a forward visit to unread evidence and is prohibited.",
      "completedStateHandling": "Do not mark a replacement detour complete. Drop completed/visited structural ID; map current position/bookmark to the stable origin evidence unit."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-according-to-ruari-king--route-visit",
      "newStableIds": [],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "None; the old step was a forward visit to unread evidence and is prohibited.",
      "completedStateHandling": "Do not mark a replacement detour complete. Drop completed/visited structural ID; map current position/bookmark to the stable origin evidence unit."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-gossip-week-according-to-ruari-king--route-return",
      "newStableIds": [],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, bankReturnStepId, bankRevisitStepId",
      "semanticEquivalence": "None; the old step was a forward visit to unread evidence and is prohibited.",
      "completedStateHandling": "Do not mark a replacement detour complete. Drop completed/visited structural ID; map current position/bookmark to the stable origin evidence unit."
    },
    {
      "oldVersion": "—",
      "oldStableId": "—",
      "newStableIds": [
        "2015-data-gossip-week-mad-mark--route-visit"
      ],
      "stateFieldsAffected": "completed, visited, bookmarks",
      "semanticEquivalence": "New legal backward comparison; no old learner action is equivalent.",
      "completedStateHandling": "Begin incomplete. Do not infer completion from the removed forward route."
    },
    {
      "oldVersion": "—",
      "oldStableId": "—",
      "newStableIds": [
        "2015-data-gossip-week-mad-mark--route-return"
      ],
      "stateFieldsAffected": "completed, visited, bookmarks",
      "semanticEquivalence": "New legal backward comparison; no old learner action is equivalent.",
      "completedStateHandling": "Begin incomplete. Do not infer completion from the removed forward route."
    },
    {
      "oldVersion": "—",
      "oldStableId": "—",
      "newStableIds": [
        "2015-data-uk-news-transcript-he-falls-over--route-visit"
      ],
      "stateFieldsAffected": "completed, visited, bookmarks",
      "semanticEquivalence": "New legal backward comparison; no old learner action is equivalent.",
      "completedStateHandling": "Begin incomplete. Do not infer completion from the removed forward route."
    },
    {
      "oldVersion": "—",
      "oldStableId": "—",
      "newStableIds": [
        "2015-data-uk-news-transcript-he-falls-over--route-return"
      ],
      "stateFieldsAffected": "completed, visited, bookmarks",
      "semanticEquivalence": "New legal backward comparison; no old learner action is equivalent.",
      "completedStateHandling": "Begin incomplete. Do not infer completion from the removed forward route."
    },
    {
      "oldVersion": "—",
      "oldStableId": "—",
      "newStableIds": [
        "2015-stage4-review-podcast-merchandise"
      ],
      "stateFieldsAffected": "completed, visited, complete",
      "semanticEquivalence": "New cumulative review boundary.",
      "completedStateHandling": "For an old fully complete Stage 4 save only, grant migration credit when every preceding source unit is complete and the matching Stage 3 field is already heard/saved; otherwise leave incomplete."
    },
    {
      "oldVersion": "—",
      "oldStableId": "—",
      "newStableIds": [
        "2015-stage4-review-podcast-video"
      ],
      "stateFieldsAffected": "completed, visited, complete",
      "semanticEquivalence": "New cumulative review boundary.",
      "completedStateHandling": "For an old fully complete Stage 4 save only, grant migration credit when every preceding source unit is complete and the matching Stage 3 field is already heard/saved; otherwise leave incomplete."
    },
    {
      "oldVersion": "2015-b2-stage4-v1",
      "oldStableId": "2015-data-stage4-final-coverage-audit",
      "newStableIds": [
        "2015-data-stage4-final-coverage-audit"
      ],
      "stateFieldsAffected": "stepId, completed, visited, bookmarks, complete",
      "semanticEquivalence": "Same terminal audit ID, but stronger aggregate prerequisites.",
      "completedStateHandling": "Preserve ID; set complete=true only after all 219 candidate steps and aggregate route/review/revision/detour/bank gates pass."
    }
  ],
  "expectedEvidenceUnits": 206,
  "expectedRouteSteps": 10,
  "expectedPodcastReviews": 2,
  "expectedTotalSteps": 219
});
})();
