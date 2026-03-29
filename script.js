// 曜日の日本語マッピング
const weekdays = {
    'Sunday': '日曜日',
    'Monday': '月曜日',
    'Tuesday': '火曜日',
    'Wednesday': '水曜日',
    'Thursday': '木曜日',
    'Friday': '金曜日',
    'Saturday': '土曜日'
};

function updateClock() {
    const now = new Date();

    // 時刻の取得と表示 (HH:MM:SS)
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const timeString = `${hours}:${minutes}:${seconds}`;

    // 日付の取得と表示
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const weekday = weekdays[now.toLocaleDateString('en-US', { weekday: 'long' })];
    const dateString = `${year}年 ${month}月 ${day}日 (${weekday})`;

    // DOM要素の更新
    document.getElementById('time').textContent = timeString;
    document.getElementById('date').textContent = dateString;
}

// 初回実行
updateClock();

// 1秒ごとに更新
setInterval(updateClock, 1000);
