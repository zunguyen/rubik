function createCfopMethod(beginnerSteps) {
  const beginner = id => beginnerSteps.find(step => step.id === id);
  const example = (id, label, setup, steps, formula, result, tip, groups) =>
    toCase(id, label, setup, steps, formula, fromEnd(formula), result, tip, formula, groups);
  const lesson = (id, short, title, recognition, goal, done, cases) =>
    ({ id, short, title, recognition, goal: [goal, done], cases });
  const sune = "R U R' U R U2 R'";
  const antisune = "R U2 R' U' R U' R'";
  const cycleRight = "R U' R U R U R U' R' U' R2";
  const cycleLeft = inverse(cycleRight).join(' ');
  const f2lDone = 'Trắng xuống dưới, xanh lá khớp mặt trước, đỏ khớp mặt phải.';
  const f2lTip = 'Trên khối thật, làm từng khe. Tìm cạnh có đúng hai màu bên hông của viên góc. Nếu một viên kẹt ở dưới, dùng khe đang trống để đưa viên đó lên tầng trên rồi nhận diện lại.';
  const leftDone = 'Trắng xuống dưới, xanh lá khớp mặt trước, cam khớp mặt trái.';
  const f2lCase = (id, label, setup, steps, formula, pairedAt, options = {}) => {
    const groups = pairedAt ? [{ at: 0, label: 'Ghép hai viên' }, { at: pairedAt, label: 'Lắp cặp' }]
      : [{ at: 0, label: 'Lắp cặp' }];
    return {
      ...example(id, label, setup, steps, formula, options.slot === 'left' ? leftDone : f2lDone, f2lTip, options.groups || groups),
      pairedAt, ...options
    };
  };
  const basics = [
    f2lCase('f2l-basic-right', 'Đã ghép · lắp bên phải',
      'Khe đích ở trước–phải. Cặp đã ghép nằm trên mép trước, lệch trái. Ô trắng nhìn sang trái.',
      ['R mở khe bên phải. Hai viên vẫn ở nguyên chỗ.', 'U′ đưa cả cặp sang phải, vào mặt vừa mở.', 'R′ đóng khe và hạ cả cặp xuống.'],
      "R U' R'", 0, { pairedCue: 'Cặp đã ghép nằm trên mép trước, lệch trái. Mở khe bên phải để đón cặp.' }),
    f2lCase('f2l-basic-left', 'Đã ghép · lắp bên trái',
      'Khe đích ở trước–trái. Cặp đã ghép nằm trên mép trước, lệch phải. Ô trắng nhìn sang phải.',
      ['L′ mở khe bên trái. Hai viên vẫn ở nguyên chỗ.', 'U đưa cả cặp sang trái, vào mặt vừa mở.', 'L đóng khe và hạ cả cặp xuống.'],
      "L' U L", 0, { slot: 'left', pairedCue: 'Cặp đã ghép nằm trên mép trước, lệch phải. Mở khe bên trái để đón cặp.' }),
    f2lCase('f2l-side', 'Ghép một nước · lắp bên phải',
      'Khe đích ở trước–phải. Góc ở ngay trên khe, ô trắng nhìn sang phải. Cạnh ở mép sau, ô xanh lá hướng lên.',
      ['R đưa góc ra sau cho hai viên gặp nhau. Dừng nhìn xanh lá kề xanh lá, đỏ kề đỏ.', 'U đưa cả cặp về phía trước.', 'R′ hạ cả cặp vào khe.'],
      "R U R'", 1, { pairedCue: 'Đã ghép ở mép sau. Xanh lá kề nhau trên đỉnh, đỏ kề nhau ở mặt sau.' }),
    f2lCase('f2l-basic-join-left', 'Ghép một nước · lắp bên trái',
      'Khe đích ở trước–trái. Góc ở ngay trên khe, ô trắng nhìn sang trái. Cạnh ở mép sau, ô xanh lá hướng lên.',
      ['L′ đưa góc ra sau để ghép với cạnh.', 'U′ đưa cả cặp về phía trước.', 'L hạ cả cặp vào khe.'],
      "L' U' L", 1, { slot: 'left', pairedCue: 'Đã ghép ở mép sau. Xanh lá kề nhau trên đỉnh, cam kề nhau ở mặt sau.' })
  ];
  const photoCase = (edgePosition, edgeLabel, pairing) => ({
    ...example('f2l-front-' + edgePosition, 'Ô trắng nhìn ra trước · cạnh ở mép ' + edgeLabel,
      'Cầm như ảnh: tâm cam ở mặt trước, tâm xanh dương ở bên phải, tâm vàng ở trên. Góc ★ trắng–cam–xanh dương nằm trên khe trước–phải và miếng trắng nhìn về bạn. Cạnh ● cam–xanh dương nằm ở mép ' + edgeLabel + ' tầng trên, miếng cam hướng lên.',
      [
        'Tìm góc có ba màu trắng, cam và xanh dương. Chọn cạnh có đúng hai màu cam và xanh dương.',
        'Ghép cặp bằng ' + displayTurn(pairing) + '. Dừng lại khi hai ô cam kề nhau trên đỉnh, hai ô xanh dương kề nhau ở mặt sau.',
        'Lắp cả cặp bằng U′ R U2 R′. Kiểm tra trắng ở dưới, cam ở mặt trước và xanh dương ở mặt phải.'
      ],
      pairing + " U' R U2 R'", 'Trắng xuống dưới, cam khớp mặt trước, xanh dương khớp mặt phải.',
      f2lTip, [{ at: 0, label: 'Ghép cặp' }, { at: 4, label: 'Lắp vào khe' }]),
    pairedAt: 4,
    displayColors: { G: 'O', R: 'B', B: 'R', O: 'G' },
    pairedCue: 'Đã ghép: hai ô cam kề nhau ở mặt trên, hai ô xanh dương kề nhau ở mặt sau.'
  });
  const yellow = (id, label, setup, formula) => example(id, label, setup, [
    'Giữ tâm vàng ở trên. So các ô vàng trên đỉnh và ở hàng trên của bốn mặt bên với hình mẫu.',
    'Xoay tầng trên để khớp hướng của mẫu, sau đó thực hiện đủ công thức.'
  ], formula, 'Mặt trên đã vàng kín. Sang bước 5 để xếp lại các viên cho khớp màu bên hông.',
  'Nếu mặt trên đã vàng kín thì sang bước 5. Màu bên hông sẽ được căn sau.');
  const cornerSwap = (id, label, setup, formula) => example(id, label, setup, [
    'Để mặt vàng ở trên. Chỉ xét hai ô ở hai đầu của hàng trên mỗi mặt bên.',
    'Cầm đúng hướng và chạy đủ công thức. Nếu cần, xoay tầng trên để màu hai góc trên mỗi mặt trùng ô giữa của mặt đó.'
  ], formula, 'Bốn góc đã đúng chỗ. Sang bước 6 nếu các ô giữa của hàng trên còn lệch màu.',
  'Nếu cả bốn mặt đã có hai ô góc cùng màu, chỉ cần căn tầng trên và sang bước 6.');
  const edgeSwap = (id, label, setup, formula, groups) => example(id, label, setup, [
    'Căn bốn góc cho khớp màu ô giữa trước. Giữ mặt vàng ở trên.',
    'Nhìn ô giữa hàng trên ở mỗi mặt bên. So với ô giữa của mặt đó để biết viên nào cần di chuyển.',
    'Cầm đúng hướng theo mẫu, rồi làm trọn công thức.'
  ], formula, 'Rubik hoàn chỉnh. Mỗi mặt đều có một màu.',
  'Nếu mọi cạnh đều đã khớp sau khi căn tầng trên, bạn đã giải xong.', groups);

  return {
    id: 'cfop',
    name: 'Cách 2 · CFOP nhập môn',
    start: 'f2l',
    steps: [
      beginner('intro'),
      {
        ...beginner('white-cross'),
        title: 'Tạo thập trắng trực tiếp',
        overview: 'Tìm bốn viên cạnh có màu trắng. Màu còn lại trên mỗi viên cho biết viên đó phải khớp với tâm nào.',
        referenceSummary: 'Bốn cạnh trắng tạo dấu cộng quanh tâm trắng. Màu bên hông của mỗi cạnh khớp với tâm cùng màu.',
        cases: [
          toCase('cross-goal', 'Thập trắng đã khớp', 'Bấm Mặt dưới để xem dấu cộng trắng, rồi kéo khối để kiểm tra bốn mặt bên.', [], '', whiteCornerGoal,
            'Khi cầm tâm trắng ở dưới, ô ngay dưới mỗi tâm bên phải cùng màu với tâm đó.', '', '')
        ]
      },
      lesson('f2l', 'Ghép cặp cho hai tầng đầu', 'F2L · Tìm, ghép, lắp cặp',
        'Sau thập trắng, tìm một góc trắng và cạnh có cùng hai màu bên hông.',
        'Ghép 4 cặp góc–cạnh để hoàn thành hai tầng dưới.',
        'Mặt trắng kín và hai hàng dưới của mỗi mặt bên cùng màu với ô giữa.', [
          ...basics,
          { ...example('f2l-up', 'Ô trắng hướng lên · cạnh ở mép sau', 'Giữ trắng ở dưới, xanh lá trước mặt, đỏ bên phải. ★ là góc trắng–đỏ–xanh lá, ● là cạnh đỏ–xanh lá.',
            ['Tìm hai viên có cùng màu đỏ và xanh lá. Chúng cùng thuộc khe giữa mặt trước và mặt phải.',
             'Ghép cặp bằng U R U2 R′. Sau nước R, viên cạnh tạm xuống phía sau. U2 đưa góc đến gần cạnh, rồi R′ đưa cả hai lên cùng nhau.',
             'Dừng để nhìn: hai ô đỏ nằm cạnh nhau ở mặt phải, hai ô xanh lá nằm cạnh nhau ở mặt trên.',
             'Lắp vào khe bằng U R U′ R′. Đưa cặp sang bên, mở khe, đưa cặp lại, đóng khe.'],
            "U R U2 R' U R U' R'", f2lDone, f2lTip,
            [{ at: 0, label: 'Ghép cặp' }, { at: 4, label: 'Lắp vào khe' }]),
            pairedAt: 4 },
          f2lCase('f2l-side-same-back', 'Trắng sang phải · hai ô trên cùng màu · cạnh sau',
            'Tâm xanh lá ở trước, đỏ ở bên phải. Góc trắng nằm ngay trên khe trước–phải, trắng quay sang phải. Cạnh ở mép sau. Cả hai ô ngửa lên đều đỏ.',
            ['U đưa góc sang trái và cạnh sang phải. F′ giấu góc xuống dưới.',
             'Góc sẽ trở lên ở góc trước bên trái. Đưa cạnh từ mép phải sang mép trái bằng U2. F trả góc lên cạnh nó.',
             'Lặp lại đúng bốn nước vừa làm. U dời cả cặp khỏi mặt trước, F′ mở khe, U2 đưa cặp đến khe và F hạ cặp xuống.'],
            "U F' U2 F U F' U2 F", 4, { pairedCue: 'Hai ô đỏ chạm nhau ở mặt trên, hai ô xanh lá chạm nhau ở mặt trái. Lặp lại cùng cụm để lắp.' }),
          photoCase('back', 'sau', "U' R U R'"),
          photoCase('left', 'trái', "U' R U2 R'"),
          f2lCase('f2l-side-different-left', 'Trắng sang phải · hai ô trên khác màu · cạnh trái',
            'Để tâm trắng ở dưới, xanh dương ở trước và đỏ bên phải. Góc trắng–đỏ–xanh dương nằm ngay trên khe trước–phải, ô trắng quay sang phải. Cạnh đỏ–xanh dương ở mép trái, ô xanh dương ngửa lên.',
            ['U′ đưa góc ra sau bên phải, cạnh ra mép trước. R giấu góc, U dời cạnh sang trái và R′ trả góc lên.',
             'U đưa góc về trên khe, cạnh ra mép sau. Giờ R đưa góc ra sau gặp cạnh. Hai ô xanh dương chạm nhau ở trên, hai ô đỏ chạm nhau ở mặt sau.',
             'U đưa cả cặp về trước. R′ hạ cả cặp vào khe.'],
            "U' R U R' U R U R'", 6, { readyAt: 5, displayColors: { G: 'B', R: 'R', B: 'G', O: 'O' },
              result: 'Trắng xuống dưới, xanh dương khớp mặt trước, đỏ khớp mặt phải.',
              pairedCue: 'Đã ghép ở mép sau. Dùng U R′ để đưa cặp về trước và hạ vào khe.',
              groups: [{ at: 0, label: 'Căn lại' }, { at: 5, label: 'Ghép một nước' }, { at: 6, label: 'Lắp cặp' }] }),
          f2lCase('f2l-different', 'Trắng nhìn ra trước · hai ô trên khác màu',
            'Khe ở trước–phải. Góc ở ngay trên khe, ô trắng nhìn ra trước và xanh lá hướng lên. Viên cạnh ở mép sau, ô đỏ hướng lên.',
            ['U đưa cạnh từ mép sau sang mép phải.', 'R cất cạnh. U dời góc trong khi cạnh đứng yên. R′ đưa cạnh lên lại.', 'U2 đưa góc về trên khe, cạnh sang mép trái.', 'F′ dời góc sang trái. U′ ghép hai viên ở mép trước. F hạ cả cặp.'],
            "U R U R' U2 F' U' F", 7, { pairedCue: 'Hai ô xanh lá kề nhau ở mặt trước và hai ô đỏ kề nhau trên đỉnh. Xoay F để hạ cặp.',
              groups: [{ at: 0, label: 'Căn cạnh' }, { at: 1, label: 'Cất cạnh, dời góc' }, { at: 4, label: 'Căn lại' }, { at: 5, label: 'Ghép ở mép trước' }, { at: 7, label: 'Lắp cặp' }] }),
          f2lCase('f2l-front-turn', 'Trắng ngửa · ghép bằng F′ và F',
            'Tâm cam ở trước, xanh dương bên phải. Góc trắng–cam–xanh dương ở trên–sau–trái, trắng ngửa lên. Cạnh ở mép phải, xanh dương hướng lên.',
            ['U đưa cạnh ra mép trước để ô cam bên hông khớp tâm cam.', 'F′ cất cạnh xuống. U2 đưa góc tới gần cạnh. F đưa cả hai lên thành cặp, ô trắng quay sang phải.', 'U′ chuyển cặp sang mép phải. F′ mở khe, U đưa cặp vào mặt trước, F hạ cả hai.'],
            "U F' U2 F U' F' U F", 4, { displayColors: { G: 'O', R: 'B', B: 'R', O: 'G' }, result: 'Trắng xuống dưới, cam khớp mặt trước, xanh dương khớp mặt phải.',
              pairedCue: 'Ô trắng nhìn sang phải. Hai ô xanh dương kề nhau trên đỉnh và hai ô cam kề nhau ở mặt trước.',
              groups: [{ at: 0, label: 'Căn cạnh' }, { at: 1, label: 'Cất cạnh, ghép góc' }, { at: 4, label: 'Lắp bằng mặt trước' }] }),
          f2lCase('f2l-trapped', 'Cạnh kẹt trong khe · đưa lên trước',
            'Cạnh đã nằm trong khe trước–phải. Góc trắng của cặp đang ở trên, lệch sang trái.',
            ['R mở khe chứa cạnh. U đưa cạnh ra khỏi mặt phải. R′ đóng khe.', 'U2 đưa góc về trên khe. Bây giờ trắng nhìn sang phải, cạnh ở mép sau.', 'Dùng thế cơ bản R U R′. Nước R ghép cặp, U đưa cặp về và R′ hạ xuống.'],
            "R U R' U2 R U R'", 5, { readyAt: 4, pairedCue: 'Đã ghép ở mép sau. Dùng U R′ để đưa cặp về khe và hạ xuống.',
              groups: [{ at: 0, label: 'Đưa cạnh lên' }, { at: 3, label: 'Căn góc' }, { at: 4, label: 'Ghép một nước' }, { at: 5, label: 'Lắp cặp' }] }),
          f2lCase('f2l-split', 'Hai viên sát nhau · lệch màu',
            'Hai ô xanh lá kề nhau trên đỉnh. Nhìn mặt trước sẽ thấy ô trắng của góc kề ô đỏ của cạnh.',
            ['F′ đưa cạnh xuống trong khi góc vẫn ở tầng trên. U dời góc. F đưa cạnh lên lại.', 'U2 đưa góc về trên khe. Trắng nhìn sang phải, cạnh ở mép sau.', 'Xử lý bằng thế cơ bản R U R′.'],
            "F' U F U2 R U R'", 5, { readyAt: 4, pairedCue: 'Đã ghép ở mép sau. Dùng U R′ để đưa cặp về khe và hạ xuống.',
              groups: [{ at: 0, label: 'Tách hai viên' }, { at: 3, label: 'Căn góc' }, { at: 4, label: 'Ghép một nước' }, { at: 5, label: 'Lắp cặp' }] }),
          { ...example('f2l-paired', 'Hai viên đã ghép đúng màu', 'Góc ★ và cạnh ● đã sát nhau, đỏ chạm đỏ bên phải, xanh lá chạm xanh lá ở trên.',
            ['Nhận ra hai viên đã thành cặp. Đưa cặp sang bên bằng U.',
             'Mở khe bằng R, đưa cặp lại bằng U′, rồi đóng khe bằng R′.'],
            "U R U' R'", f2lDone, f2lTip, [{ at: 0, label: 'Lắp vào khe' }]),
            pairedAt: 0 }
        ]),
      beginner('yellow-cross'),
      lesson('cfop-oll', 'Làm kín mặt vàng', 'Làm kín mặt vàng · 2-Look OLL',
        'Đã có thập vàng. Nhìn các miếng vàng ở bốn góc, kể cả phía bên hông.',
        'Xoay bốn góc để cả mặt trên thành màu vàng.',
        'Cả 9 ô trên đỉnh đều vàng. Các hàng bên có thể vẫn lệch màu.', [
          yellow('sune', '1 góc vàng · Sune', 'Một góc vàng hướng lên ở phía sau bên trái. Miếng vàng của góc trước–phải nhìn ra mặt trước.', sune),
          yellow('antisune', '1 góc vàng · Anti-Sune', 'Một góc vàng hướng lên ở phía sau bên phải. Miếng vàng của góc trước–phải nhìn sang bên phải.', antisune),
          yellow('oll-h', '0 góc vàng · hai cặp đối diện', 'Bên phải có hai miếng vàng ở hai đầu hàng trên. Bên trái cũng có hai miếng vàng.', "R U R' U R U' R' U R U2 R'"),
          yellow('oll-pi', '0 góc vàng · một cặp bên', 'Hai miếng vàng nằm ở hai đầu hàng trên của mặt trái. Dùng hình mẫu để căn cả hai miếng vàng còn lại.', "R U2 R2 U' R2 U' R2 U2 R"),
          yellow('oll-u', '2 góc vàng · hai ô vàng nhìn về bạn', 'Hai góc phía sau hướng vàng lên. Hai miếng vàng còn lại nhìn ra mặt trước.', "R2 D R' U2 R D' R' U2 R'"),
          yellow('oll-diagonal', '2 góc vàng · nằm chéo nhau', 'Hai góc hướng vàng lên nằm chéo nhau. Căn để một góc vàng ở trước–phải và một góc vàng ở sau–trái.', sune + ' U2 ' + antisune),
          yellow('oll-t', '2 góc vàng · hai ô vàng nhìn ra hai phía', 'Hai góc bên phải hướng vàng lên. Hai miếng vàng còn lại nhìn ra mặt trước và mặt sau.', sune + " U' " + antisune)
        ]),
      lesson('cfop-pll-corners', 'Xếp bốn góc tầng trên', 'Xếp bốn góc về đúng mặt bên · PLL',
        'Mặt trên vàng kín. Nhìn hai ô ở hai đầu hàng trên mỗi mặt bên.',
        'Đưa các viên góc về đúng vị trí mà vẫn giữ mặt trên vàng kín.',
        'Ở mỗi mặt bên, hai đầu hàng trên khớp màu với ô giữa.', [
          cornerSwap('pll-adjacent', 'Có một mặt với hai góc cùng màu', 'Tìm mặt bên có hai ô góc cùng màu. Xoay cả khối, vẫn giữ vàng ở trên, để cặp cùng màu ở bên trái.', "R U R' U' R' F R2 U' R' U' R U R' F'"),
          cornerSwap('pll-diagonal', 'Chưa có mặt nào có hai góc cùng màu', 'Nếu cả bốn mặt bên đều có hai ô góc khác màu, giữ vàng ở trên và chọn mặt trước bất kỳ.', "F R U' R' U' R U R' F' R U R' U' R' F R F'")
        ]),
      lesson('cfop-pll-edges', 'Xếp bốn cạnh và hoàn tất', 'Xếp các cạnh tầng trên · PLL',
        'Mặt vàng đã kín và bốn góc đã khớp màu. Giờ chỉ kiểm tra ô giữa của hàng trên.',
        'Đưa bốn cạnh về đúng mặt bên.',
        'Cả sáu mặt đều đồng màu trên từng mặt.', [
          edgeSwap('pll-ua', 'Một cạnh đúng · mặt trước cần sang phải', 'Giữ cạnh đã đúng ở mặt sau. Nếu màu của ô giữa hàng trên mặt trước khớp tâm bên phải, chọn mẫu này.', cycleRight),
          edgeSwap('pll-ub', 'Một cạnh đúng · mặt trước cần sang trái', 'Giữ cạnh đã đúng ở mặt sau. Nếu màu của ô giữa hàng trên mặt trước khớp tâm bên trái, chọn mẫu này.', cycleLeft),
          edgeSwap('pll-h', 'Bốn cạnh lệch · đổi chỗ đối diện', 'Cạnh trước cần sang sau và cạnh trái cần sang phải. Mẫu dùng hai lượt đổi cạnh và một nước căn ở giữa.', cycleRight + ' U ' + cycleRight + " U'",
            [{ at: 0, label: 'Đổi cạnh lượt 1' }, { at: 11, label: 'Căn tầng trên' }, { at: 12, label: 'Đổi cạnh lượt 2' }, { at: 23, label: 'Căn lại' }]),
          edgeSwap('pll-z', 'Bốn cạnh lệch · đổi chỗ liền nhau', 'Cầm sao cho cạnh trước cần sang phải, còn cạnh sau cần sang trái. Mẫu dùng hai lượt đổi cạnh.', cycleRight + " U' " + cycleRight + ' U',
            [{ at: 0, label: 'Đổi cạnh lượt 1' }, { at: 11, label: 'Căn tầng trên' }, { at: 12, label: 'Đổi cạnh lượt 2' }, { at: 23, label: 'Căn lại' }])
        ])
    ]
  };
}

const F2L_REFERENCE_GROUPS = [
  { title: 'Đã ghép · lắp bên phải', cases: [['f2l-basic-right', 'Cặp ở mép trước, lệch trái.', 0]] },
  { title: 'Đã ghép · lắp bên trái', cases: [['f2l-basic-left', 'Cặp ở mép trước, lệch phải.', 0]] },
  { title: 'Ghép một nước · lắp bên phải', cases: [['f2l-side', 'Trắng nhìn sang phải, cạnh ở mép sau.', 1]] },
  { title: 'Ghép một nước · lắp bên trái', cases: [['f2l-basic-join-left', 'Trắng nhìn sang trái, cạnh ở mép sau.', 1]] },
  {
    title: 'Lắp cặp bằng U R U′ R′',
    cases: [
      ['f2l-paired', 'Hai viên đã ghép đúng màu.', 0],
      ['f2l-up', 'Trắng hướng lên, cạnh ở mép sau. Ô xanh lá của cạnh hướng lên.', 4]
    ]
  },
  {
    title: 'Trắng nhìn ra trước',
    cue: 'Trong hai mẫu này, ô cam trên viên góc và ô cam trên viên cạnh cùng hướng lên.',
    cases: [
      ['f2l-front-back', 'Cạnh ở mép sau · dùng U ở giữa.', 4],
      ['f2l-front-left', 'Cạnh ở mép trái · dùng U2 ở giữa.', 4]
    ]
  },
  {
    title: 'Hai ô trên cùng màu · trắng sang phải',
    cue: 'Lần đầu giấu góc để ghép. Lần sau lặp đúng cụm đó để lắp.',
    cases: [['f2l-side-same-back', 'Cạnh ở mép sau · trắng sang phải.', 4]]
  },
  {
    title: 'Trắng ngửa · ghép bằng mặt trước',
    cases: [['f2l-front-turn', 'Cạnh ở mép phải, xanh dương hướng lên.', 4]]
  }
];

const F2L_START_CUES = {
  'f2l-basic-right': 'Cặp đã ghép. Xoay R để mở khe phải.',
  'f2l-basic-left': 'Cặp đã ghép. Xoay L′ để mở khe trái.',
  'f2l-side': 'Xoay R để góc gặp cạnh ở mép sau.',
  'f2l-basic-join-left': 'Xoay L′ để góc gặp cạnh ở mép sau.',
  'f2l-paired': 'Cặp đã ghép. Xoay U để dời cả cặp sang bên.',
  'f2l-up': 'Xoay U để đưa cạnh vào mặt phải trước khi cất.',
  'f2l-front-turn': 'Xoay U để ô cam trên cạnh khớp tâm cam.',
  'f2l-side-same-back': 'Hai ô đỏ ngửa lên. U đưa góc sang trái để F′ giấu góc.',
  'f2l-front-back': 'Hai ô trên cùng màu. Xoay U′ để căn góc.',
  'f2l-front-left': 'Hai ô trên cùng màu. Xoay U′ để căn góc.',
  'f2l-side-different-left': 'U′ đưa góc ra sau và cạnh ra trước để cất góc.',
  'f2l-different': 'Hai ô trên khác màu. Xoay U đưa cạnh sang phải.',
  'f2l-trapped': 'Xoay R mở khe để đưa cạnh đang mắc lên.',
  'f2l-split': 'Xoay F′ để hạ cạnh và tách hai viên.'
};
