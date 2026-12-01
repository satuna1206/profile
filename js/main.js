const hobbyWords = ["趣味", "好きなこと", ];
const foodWords = ["食べ物", "ごはん"];
const hometownWords = ["出身", "どこから"];

const rules = [
    { words: ["嫌いな食べ物", "苦手な食べ物"], reply: "ピーマンが苦手です。" },
    { words: hobbyWords, reply: "ゲームと散歩です。" },
    { words: foodWords, reply: "カレーです。" },
    { words: hometownWords, reply: "名古屋です。" },
    { words: ["誕生日"], reply: "2月です。" },
    { words: ["好き"], reply: "ねこが好きです。" }
];

const geemwords =["ゲームは何しますか？"]
const completegeemwords =["最高何時間連続でプレイしましたか？",]
const notgeemwords =["嫌いなゲームは？"]
const goodDaywords =["好きな曜日は？"]
const notDaywords =["嫌いなようびは？"]
const starwords =["好きな星座は？"]
const foodbatoruwords =["きのこの山とたけのこの里、どっち派ですか？"]
const Youtuberwords =["好きなYoutuberは誰ですか？"]


console.log("main.js を読み込みました");

function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent = name + "さん、来てくれてありがとう！うれしいな～";
}

function hasWord(question, words) {
    for (const word of words) {
        if (question.includes(word)) {
            return true;
        }
    }
    return false;
}

function findReply(question) {
    for (const rule of rules) {
        if (hasWord(question, rule.words)) {
            return rule.reply;
        }
    }
    return "";
}

function addMessage(text, who) {
    // 吹き出しの部品を作る
    const bubble = document.createElement("p");
    // 受け取った文を入れる
    bubble.textContent = text;
    // bubble と、受け取った who（user か bot）の class を付ける
    bubble.className = "bubble " + who;
    // 会話の箱に足す
    document.getElementById("log").appendChild(bubble);
}

function answer() {
    const question = document.getElementById("question").value;
    
    addMessage(question, "user");
    const message = findReply(question);
    if (message === "") {
        addMessage("その質問には、まだ答えられません。", "bot unknown");
    } else {
        addMessage(message, "bot");
    }


    if (hasWord(question,geemwords)) {
        message = "ヴァロラントとマイクラ、最近だと、World of WarshipsとTHE finalSをやってるよ";
    } else if (hasWord(question,completegeemwords)) {
        message = "ゾイドワイルドインフィニティーブラストで24時間プレイした。";
    } else if (hasWord(question,notgeemwords)) {
        message = "NFS Unboundです。";
    } else if (hasWord(question,goodDaywords)) {
        message = "月曜日と水曜日です！月曜はプログラミングがあるから！";
    } else if (hasWord(question,notDaywords)) {
        message = "木曜日です。";
    }  else if (hasWord(question,starwords)) {
        message = "カシオペア座です。";
    } else if (hasWord(question,foodbatoruwords)) {
        message = "たけのこの里です。安心して食えるから";
    }else if (hasWord(question,Youtuberwords)) {
        message = "ご自愛専一せにちさんのチャンネルです";
    }

}

// 天気の API の返事から、使う値だけを写した（仮のデータ）
const weather = {
    daily: {
        time: ["2026-12-01", "2026-12-02"],
        temperature_2m_max: [17.6, 11.2],
        temperature_2m_min: [9.4, 6.6]
    }
};
console.log(weather.daily.temperature_2m_max[0]);

