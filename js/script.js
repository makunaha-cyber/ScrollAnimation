// 監視対象が範囲内に現れたら実行する動作
const showJoshi = (entries) => {
  const keyframes = {
    opacity: [0, 1],
    translate: ['200px 0', 0],
    // 最初は横に200pxだけ飛び出した状態で、それがもとに戻る
  };
  entries[0].target.animate(keyframes,1200)
};

//監視ロボットの設定
const joshiObserver = new IntersectionObserver(showJoshi);

//#joshiを監視するよう指示
joshiObserver.observe(document.querySelector('#joshi'));