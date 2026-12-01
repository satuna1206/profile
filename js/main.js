const hobbyWords = ["趣味", "好きなこと", ];
const foodWords = ["食べ物", "ごはん"];
const hometownWords = ["出身", "どこから"];
const hobbyRule = { words: hobbyWords, reply: "ゲームと散歩です。" };
console.log(hobbyRule);
console.log(hobbyRule.reply);
console.log(hobbyRule.words);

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
    
    let message = "";
    let who ="bot";
    if (hasWord(question, hobbyRule.words)) {
        message = hobbyRule.reply;
    } else if (hasWord(question, foodWords) && question.includes("嫌い")) {
        message = "ピーマンが苦手です。";
    } else if (hasWord(question, foodWords)) {
        message = "カレーです。";
    } else if (hasWord(question, hometownWords)) {
        message = "名古屋です。";
    } else if (question.includes("好き")) {
        message = "ねこが好きです。";
    } else
        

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


    else {
        message = "その質問には、まだ答えられません。";
        who = "bot unknown"
    }
    addMessage(question, "user");
    addMessage(message, who);
}


