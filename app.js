const places = {
  forbidden: {
    title: "故宫博物院",
    kicker: "Imperial Palace",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Forbidden_City%2C_Beijing.jpg?width=1500",
    alt: "故宫博物院红墙与宫殿",
    desc:
      "故宫是北京最具代表性的城市符号。沿午门、太和殿、中轴线一路向北，空间层层递进，红墙与金色屋顶把皇城的秩序感推到极致。",
    mood: "庄重 / 壮阔",
    time: "3-4 小时",
    fit: "历史与摄影",
  },
  greatwall: {
    title: "慕田峪长城",
    kicker: "Great Wall",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Great_Wall_of_China_in_Beijing_(20572288804).jpg?width=1500",
    alt: "慕田峪长城蜿蜒于北京山脊",
    desc:
      "慕田峪视野开阔，山势舒展，城墙随山脊起伏。相比热门城区景点，它更像一次短途山野旅行，适合把完整半天留给风景。",
    mood: "开阔 / 英气",
    time: "半天",
    fit: "徒步与远眺",
  },
  tiantan: {
    title: "天坛公园",
    kicker: "Temple of Heaven",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Temple_Of_Heaven.jpg?width=1500",
    alt: "天坛祈年殿蓝色琉璃瓦建筑",
    desc:
      "天坛用圆形祭坛、蓝瓦殿宇和大片松柏营造出接近天空的仪式感。清晨的公园很有生活气，祈年殿则是最利落的北京剪影。",
    mood: "清朗 / 克制",
    time: "2-3 小时",
    fit: "晨游与建筑",
  },
  summer: {
    title: "颐和园",
    kicker: "Summer Palace",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Summer_Palace%2C_Beijing%2C_China.jpg?width=1500",
    alt: "颐和园昆明湖与皇家园林",
    desc:
      "颐和园把湖面、长廊、万寿山和西堤串成一幅缓慢展开的长卷。它不适合赶路，最好的方式是沿水边走，让城市节奏自然降下来。",
    mood: "舒展 / 典雅",
    time: "3-5 小时",
    fit: "慢逛与湖景",
  },
  shichahai: {
    title: "什刹海",
    kicker: "Hutong Lake",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Beijing_Shichahai.jpg?width=1500",
    alt: "什刹海水岸与北京胡同街区",
    desc:
      "什刹海连接水岸、胡同、老宅与夜色。白天适合散步进小巷，傍晚则能看到北京更柔软的一面，适合作为一天行程的收尾。",
    mood: "松弛 / 烟火",
    time: "2 小时起",
    fit: "夜游与 City Walk",
  },
};

const panel = document.querySelector(".landmark-panel");
const image = document.querySelector("#place-image");
const title = document.querySelector("#place-title");
const kicker = document.querySelector("#place-kicker");
const desc = document.querySelector("#place-desc");
const mood = document.querySelector("#place-mood");
const time = document.querySelector("#place-time");
const fit = document.querySelector("#place-fit");
const buttons = document.querySelectorAll(".landmark-button");

function renderPlace(placeKey, animate = true) {
  const place = places[placeKey];

  if (animate) {
    panel.classList.add("is-changing");
  }

  window.setTimeout(
    () => {
      image.src = place.image;
      image.alt = place.alt;
      title.textContent = place.title;
      kicker.textContent = place.kicker;
      desc.textContent = place.desc;
      mood.textContent = place.mood;
      time.textContent = place.time;
      fit.textContent = place.fit;

      buttons.forEach((button) => {
        const isActive = button.dataset.place === placeKey;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

      panel.classList.remove("is-changing");
    },
    animate ? 170 : 0
  );
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    renderPlace(button.dataset.place);
  });
});

renderPlace("forbidden", false);
