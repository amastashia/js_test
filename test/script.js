async function fetchRate() {
  try {
    const response = await fetch("https://weather.tsukumijima.net/api/forecast/city/130030");
    const data = await response.json();
    const tdy = data.forecasts[0];
    const tmr = data.forecasts[1];
    const dat = data.forecasts[2];
    document.getElementById("w_tdy").textContent = tdy.telop;
    document.getElementById("w_tmr").textContent = tmr.telop;
    document.getElementById("w_dat").textContent = dat.telop;
    document.getElementById("r_tdy").textContent = tdy.chanceOfRain.T06_12;
    document.getElementById("r_tdy").textContent = tmr.chanceOfRain.T06_12;
    document.getElementById("r_tdy").textContent = dat.chanceOfRain.T06_12;
    document.getElementById("updated").textContent = "最終更新: " + data.publicTime;
  } catch (error) {
    document.getElementById("rate").textContent = "取得失敗";
    console.error("取得エラー:", error);
  }
}

// 初回読み込み
fetchRate();

// 10分ごとに更新
setInterval(fetchRate, 600000);
