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

const favorites = [
    { name: "ゲーム", comment: "ヴァロラン、world of Warships、を多くやっている" },
    { name: "音楽", comment: "モンハンの戦闘BGMの「THE END OF THE WILDS」を結構聞いている" },
    { name: "運動", comment: "最近だとダンスとウォーキングが多い" },
];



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
    const log = document.getElementById("log");
    log.scrollTop = log.scrollHeight;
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

let count = 0;

function showLength() {
    const question = document.getElementById("question").value;
    document.getElementById("char-count").textContent = question.length + "文字";
}

function clearLog() {
    document.getElementById("log").textContent = "";
    count = 0;
    document.getElementById("sent-count").textContent = "送った回数：" + count + "回";
}

function send(event) {
    event.preventDefault();
    answer();
    document.getElementById("question").value = "";
    showLength();
     count = count + 1;
    document.getElementById("sent-count").textContent = "送った回数：" + count + "回";

}

document.getElementById("ask-form").addEventListener("submit", send);
document.getElementById("question").addEventListener("input", showLength);
document.getElementById("clear-button").addEventListener("click", clearLog);

