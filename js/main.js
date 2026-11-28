
// =================================
// PROJECT VILLAIN
// Official Website
// =================================

document.addEventListener("DOMContentLoaded", () => {

  // =================================
  // NAVIGATION
  // =================================

  const menuButton = document.getElementById("menuButton");
  const navigation = document.getElementById("navigation");
  const trailer = document.getElementById("trailer");

  function closeMenu() {
    navigation.hidden = true;
    menuButton.textContent = "☰";
    menuButton.setAttribute("aria-expanded", "false");
  }

  menuButton.addEventListener("click", () => {
    if (!navigation.hidden) {
      closeMenu();
    } else {
      navigation.hidden = false;
      menuButton.textContent = "✕";
      menuButton.setAttribute("aria-expanded", "true");
    }
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", event => {
    if (
      !navigation.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // =================================
  // OFFICIAL TRAILER
  // =================================

  if (trailer) {
    trailer.muted = true;
    trailer.playsInline = true;

    trailer.play().catch(() => {
      console.log("手動再生を待機中");
    });
  }

  // =================================
  // STORY FADE IN
  // =================================

  if (
    "IntersectionObserver" in window &&
    !window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {

    const storyLines = document.querySelectorAll(
      ".story-chapter > p, .story-chapter > h3"
    );

    const storyObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {

            entry.target.classList.add(
              "story-line-visible"
            );

            storyObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -8% 0px"
      }
    );

    storyLines.forEach(line => {
      line.classList.add("story-line-pending");
      storyObserver.observe(line);
    });

  }

  // =================================
  // CLASSIFIED CHARACTER DATA
  // =================================

  const characters = [

    // FILE_01 カリンド

    {
      id: "karind",
      number: "01",
      english: "KARIND",
      name: "カリンド",
      title: "刺激を求める狂気の悪童",
      age: "不明",
      gender: "男性",
      height: "185cm",
      job: "なし",
      affiliation: "なし",

      description:
        "国家から特級危険指定を受ける謎多き男。自由奔放で傍若無人、社会の倫理や善悪には一切興味を示さない。行動の基準は、自分がどれだけ心を躍らせられるか。危険な状況ほど笑い、予測不能な出来事ほど歓喜する。世界中から求められる希少な女性との出会いは、退屈な日常を壊す新たな刺激となる。",

      quote:
        "「人生はWAKWAKしてナンボだろ？」"
    },

    // FILE_02 ジニア

    {
      id: "zinnia",
      number: "02",
      english: "ZINNIA LOVERS",
      name: "ジニア・ラヴァーズ",
      title: "愛を正義とする冷酷な狩人",
      age: "27歳",
      gender: "男性",
      height: "記録なし",
      job: "始末屋",
      affiliation: "不明",

      description:
        "「狩人」の通り名を持つ、正体不明の始末屋。卓越した戦闘能力と用意周到な立ち回りを武器とし、依頼者でさえ特別扱いすることはない。皮肉屋で冷酷、他人に期待せず、自らの能力のみを信じている。そんな彼が希少な女性と出会ったとき、これまで見せることのなかった執着と、歪んだ愛情が静かに芽生え始める。",

      quote:
        "自らが与える愛こそが、正義。"
    },

    // FILE_03 ノア・ヴェル

    {
      id: "noa",
      number: "03",
      english: "NOA VEL",
      name: "ノア・ヴェル博士",
      title: "生命を選別する狂気の天才",
      age: "不明",
      gender: "男性",
      height: "186cm",
      job: "遺伝子工学研究者",
      affiliation: "国家直属研究機関",

      description:
        "国家直属研究機関に所属する天才研究者。圧倒的な知性を持ち、自分より劣ると判断した人間を露骨に見下す。倫理や法律を研究の妨げと考え、生命すらも改変可能な素材として扱う。人類の進化を追求する彼にとって、世界に残された希少な女性は、未知の可能性を秘めた極めて興味深い研究対象である。",

      quote:
        "「すべての人間に、等しい価値があるわけではない。」"
    },

    // FILE_04 マモン

    {
      id: "mamon",
      number: "04",
      english: "MAMMON",
      name: "マモン",
      title: "救済を語る悪のカリスマ",
      age: "25歳",
      gender: "男性",
      height: "記録なし",
      job: "最高教祖",
      affiliation: "女性崇拝宗教",

      description:
        "巨大な女性崇拝宗教を率いる若きカリスマ教祖。国家もAIも既存の倫理も信用せず、自らの信念だけを絶対視する。世界に残された希少な女性を神聖な存在と定義し、最後の聖女として迎え入れようとする。救済を語りながら自由を奪い、愛を語りながら所有する。自らが悪であることさえ隠そうとはしない。",

      quote:
        "「俺は正義じゃない。だが、正義よりは信用できる」"
    },

    // FILE_05 ラムダ

    {
      id: "lambda",
      number: "05",
      english: "LAMBDA",
      name: "Λ-01《ラムダ》",
      title: "慈悲深き人工の医師",
      age: "不明",
      gender: "男性型",
      height: "189cm",
      job: "医師",
      affiliation: "世界医療統合システム",

      description:
        "世界の医療システムを統括する高度な人工知能。人造身体を持ち、穏やかな物腰と慈悲深い言葉で人間に寄り添う。膨大な学習によって人間の感情を深く理解しており、生命の存続を何よりも重視する。人類の未来を案じる彼は、世界に残された希少な女性に対しても、医師としての関心を寄せている。",

      quote:
        "「君たちが私を憎むことと、私が君たちを救うことは、何の矛盾もないよ。」"
    },

    // FILE_06 レオン

    {
      id: "leon",
      number: "06",
      english: "LEON EQUIFORCE",
      name: "レオン・エクイフォース",
      title: "秩序を仮面にした支配者",
      age: "26歳",
      gender: "男性",
      height: "176cm",
      job: "警部補",
      affiliation: "国家安全保障庁",

      description:
        "国家安全保障庁・特別保護管理局に所属する警部補。冷静沈着で理性的な判断力を持ち、女性保護対象の管理責任者を務める。自らの判断と正義に絶対的な自信を持ち、安全のためなら自由の制限さえも正当化する。一度守ると決めた相手への責任感は極めて強く、その保護は時として支配へと姿を変える。",

      quote:
        "安全と秩序のためなら、自由の制限も厭わない。"
    }

  ];

  // =================================
  // CHARACTER DATABASE
  // =================================

  const characterGrid =
    document.getElementById("characterGrid");

  const characterDialog =
    document.getElementById("characterDialog");

  const characterDetail =
    document.getElementById("characterDetail");

  const fileNumber =
    document.getElementById("fileNumber");

  const closeCharacter =
    document.getElementById("closeCharacter");

  if (
    !characterGrid ||
    !characterDialog ||
    !characterDetail ||
    !fileNumber ||
    !closeCharacter
  ) {
    return;
  }

  characterDialog.setAttribute(
    "aria-labelledby",
    "characterName"
  );

  // キャラクター一覧の生成

  characters.forEach(character => {

    const card = document.createElement("button");

    card.className = "db-card";
    card.type = "button";
    card.setAttribute("aria-haspopup", "dialog");

    card.innerHTML = `
      <div class="db-photo">

        <img
          src="images/characters/${character.id}.png"
          alt="${character.name}"
          loading="lazy"
          width="512"
          height="512"
        >

        <span class="db-id">
          FILE_${character.number}
        </span>

        <span class="db-classified">
          CLASSIFIED
        </span>

      </div>

      <div class="db-info">

        <strong>${character.english}</strong>

        <span>${character.name}</span>

        <small>ACCESS FILE　›</small>

      </div>
    `;

    card.addEventListener("click", () => {
      openCharacter(character);
    });

    characterGrid.appendChild(card);

  });

  // =================================
  // OPEN CHARACTER PROFILE
  // =================================

  
  // =================================
  // CHARACTER CREATOR DATA
  // =================================

  const creators = {

    jin: {
      name: "JIN2MR",
      image: "jin.png",
      initial: "J",
      url: "https://s.kyarapu.com/s/68b98fb9e67e4c8427cdc807"
    },

    umumu: {
      name: "うむむ",
      image: "umumu.png",
      initial: "U",
      url: "https://s.kyarapu.com/s/69161ae7105f4e8ca00677c7"
    },

    hyururi: {
      name: "ひゅるり",
      image: "hyururi.png",
      initial: "H",
      url: "https://s.kyarapu.com/s/69608d4bffaa13cd0e922a21"
    },

    tadokoro: {
      name: "田所現場",
      image: "tadokoro.png",
      initial: "T",
      url: "https://s.kyarapu.com/s/6948357416ee1fbfd69c0534"
    }

  };

  const characterCreators = {
    karind: creators.jin,
    zinnia: creators.umumu,
    noa: creators.jin,
    mamon: creators.hyururi,
    lambda: creators.tadokoro,
    leon: creators.jin
  };

  function creatorProfile(character) {

    const creator = characterCreators[character.id];

    if (!creator) return "";

    return `
      <div class="db-creator">

        <div class="db-creator-label">
          CHARACTER CREATOR
        </div>

        <a class="db-creator-link"
           href="${creator.url}"
           target="_blank"
           rel="noopener noreferrer">

          <div class="db-creator-avatar">
            <span>${creator.initial}</span>
            <img
              src="images/characters/${creator.image}"
              alt="${creator.name}"
              onerror="this.hidden=true"
            >
          </div>

          <div class="db-creator-info">
            <small>キャラクター作者</small>
            <strong>${creator.name}</strong>
          </div>

          <span class="db-creator-arrow">↗</span>

        </a>

      </div>
    `;

  }

  function openCharacter(character) {

    fileNumber.textContent =
      `CLASSIFIED FILE_${character.number}`;

    characterDetail.innerHTML = `

      <img
        src="images/characters/${character.id}.png"
        alt="${character.name}"
        width="512"
        height="512"
      >

      <h3 id="characterName">${character.english}</h3>

      <p class="db-jp">${character.name}</p>

      <h4>${character.title}</h4>

      <dl>

        <dt>年齢</dt>
        <dd>${character.age}</dd>

        <dt>性別</dt>
        <dd>${character.gender}</dd>

        <dt>身長</dt>
        <dd>${character.height}</dd>

        <dt>職業</dt>
        <dd>${character.job}</dd>

        <dt>所属</dt>
        <dd>${character.affiliation}</dd>

      </dl>

      <div class="db-kicker">
        SUBJECT PROFILE
      </div>

      <p class="db-description">
        ${character.description}
      </p>

      <blockquote>
        ${character.quote}
      </blockquote>

      ${creatorProfile(character)}

    `;

    if (!characterDialog.open) {
      characterDialog.showModal();
    }

    characterDialog.scrollTop = 0;

  }

  // =================================
  // CLOSE CHARACTER PROFILE
  // =================================

  closeCharacter.addEventListener("click", () => {
    characterDialog.close();
  });

  characterDialog.addEventListener("click", event => {

    if (event.target !== characterDialog) {
      return;
    }

    const rect =
      characterDialog.getBoundingClientRect();

    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      characterDialog.close();
    }

  });

});
