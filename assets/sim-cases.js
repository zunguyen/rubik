/* Practice cases, taken from the lessons (generated from METHODS in index.html). */
export const CASE_GROUPS = [
 {
  "id": "f2l-ready",
  "title": "F2L · nhét ngay bằng một cụm",
  "cases": [
   {
    "id": "f2l-paired",
    "label": "Liền · đã ghép, nhét bên phải",
    "setup": "Góc viên góc và cạnh viên cạnh đã sát nhau, đỏ chạm đỏ bên phải, xanh lá chạm xanh lá ở trên.",
    "steps": [
     "Nhận ra hai viên đã thành cặp. Đưa cặp sang bên bằng U.",
     "Mở khe bằng R, đưa cặp lại bằng U′, rồi đóng khe bằng R′."
    ],
    "moves": "U R U' R'"
   },
   {
    "id": "f2l-paired-left",
    "label": "Liền · đã ghép, nhét bên trái",
    "setup": "Khe đích ở trước–trái. Góc và cạnh đã dính thành cặp ở tầng trên, hai ô trên cùng màu.",
    "steps": [
     "U′ dời cả cặp ra xa khe.",
     "L′ U L nhét cặp vào khe trái."
    ],
    "moves": "U' L' U L"
   },
   {
    "id": "f2l-side",
    "label": "Xa · trắng sang phải, cạnh sau",
    "setup": "Khe đích ở trước–phải. Góc ở ngay trên khe, ô trắng nhìn sang phải. Cạnh ở mép sau, ô xanh lá hướng lên.",
    "steps": [
     "R đưa góc ra sau cho hai viên gặp nhau. Dừng nhìn xanh lá kề xanh lá, đỏ kề đỏ.",
     "U đưa cả cặp về phía trước.",
     "R′ hạ cả cặp vào khe."
    ],
    "moves": "R U R'"
   },
   {
    "id": "f2l-basic-right",
    "label": "Đã ghép · lắp bên phải",
    "setup": "Khe đích ở trước–phải. Cặp đã ghép nằm trên mép trước, lệch trái. Ô trắng nhìn sang trái.",
    "steps": [
     "R mở khe bên phải. Hai viên vẫn ở nguyên chỗ.",
     "U′ đưa cả cặp sang phải, vào mặt vừa mở.",
     "R′ đóng khe và hạ cả cặp xuống."
    ],
    "moves": "R U' R'"
   },
   {
    "id": "f2l-basic-left",
    "label": "Đã ghép · lắp bên trái",
    "setup": "Khe đích ở trước–trái. Cặp đã ghép nằm trên mép trước, lệch phải. Ô trắng nhìn sang phải.",
    "steps": [
     "L′ mở khe bên trái. Hai viên vẫn ở nguyên chỗ.",
     "U đưa cả cặp sang trái, vào mặt vừa mở.",
     "L đóng khe và hạ cả cặp xuống."
    ],
    "moves": "L' U L"
   },
   {
    "id": "f2l-basic-join-left",
    "label": "Ghép một nước · lắp bên trái",
    "setup": "Khe đích ở trước–trái. Góc ở ngay trên khe, ô trắng nhìn sang trái. Cạnh ở mép sau, ô xanh lá hướng lên.",
    "steps": [
     "L′ đưa góc ra sau để ghép với cạnh.",
     "U′ đưa cả cặp về phía trước.",
     "L hạ cả cặp vào khe."
    ],
    "moves": "L' U' L"
   }
  ]
 },
 {
  "id": "f2l-setup",
  "title": "F2L · cần ghép trước rồi nhét",
  "cases": [
   {
    "id": "f2l-side-same-back",
    "label": "Trắng sang phải · hai ô trên cùng màu · cạnh sau",
    "setup": "Tâm xanh lá ở trước, đỏ ở bên phải. Góc trắng nằm ngay trên khe trước–phải, trắng quay sang phải. Cạnh ở mép sau. Cả hai ô ngửa lên đều đỏ.",
    "steps": [
     "U đưa góc sang trái và cạnh sang phải. F′ giấu góc xuống dưới.",
     "Góc sẽ trở lên ở góc trước bên trái. Đưa cạnh từ mép phải sang mép trái bằng U2. F trả góc lên cạnh nó.",
     "Lặp lại đúng bốn nước vừa làm. U dời cả cặp khỏi mặt trước, F′ mở khe, U2 đưa cặp đến khe và F hạ cặp xuống."
    ],
    "moves": "U F' U2 F U F' U2 F"
   },
   {
    "id": "f2l-side-different-left",
    "label": "Trắng sang phải · hai ô trên khác màu · cạnh trái",
    "setup": "Để tâm trắng ở dưới, xanh dương ở trước và đỏ bên phải. Góc trắng–đỏ–xanh dương nằm ngay trên khe trước–phải, ô trắng quay sang phải. Cạnh đỏ–xanh dương ở mép trái, ô xanh dương ngửa lên.",
    "steps": [
     "U′ đưa góc ra sau bên phải, cạnh ra mép trước. R giấu góc, U dời cạnh sang trái và R′ trả góc lên.",
     "U đưa góc về trên khe, cạnh ra mép sau. Giờ R đưa góc ra sau gặp cạnh. Hai ô xanh dương chạm nhau ở trên, hai ô đỏ chạm nhau ở mặt sau.",
     "U đưa cả cặp về trước. R′ hạ cả cặp vào khe."
    ],
    "moves": "U' R U R' U R U R'"
   },
   {
    "id": "f2l-front-back",
    "label": "Ô trắng nhìn ra trước · cạnh ở mép sau",
    "setup": "Cầm như ảnh: tâm cam ở mặt trước, tâm xanh dương ở bên phải, tâm vàng ở trên. Góc viên góc trắng–cam–xanh dương nằm trên khe trước–phải và miếng trắng nhìn về bạn. Cạnh viên cạnh cam–xanh dương nằm ở mép sau tầng trên, miếng cam hướng lên.",
    "steps": [
     "Tìm góc có ba màu trắng, cam và xanh dương. Chọn cạnh có đúng hai màu cam và xanh dương.",
     "Ghép cặp bằng U′ R U R′. Dừng lại khi hai ô cam kề nhau trên đỉnh, hai ô xanh dương kề nhau ở mặt sau.",
     "Lắp cả cặp bằng U′ R U2 R′. Kiểm tra trắng ở dưới, cam ở mặt trước và xanh dương ở mặt phải."
    ],
    "moves": "U' R U R' U' R U2 R'"
   },
   {
    "id": "f2l-front-left",
    "label": "Ô trắng nhìn ra trước · cạnh ở mép trái",
    "setup": "Cầm như ảnh: tâm cam ở mặt trước, tâm xanh dương ở bên phải, tâm vàng ở trên. Góc viên góc trắng–cam–xanh dương nằm trên khe trước–phải và miếng trắng nhìn về bạn. Cạnh viên cạnh cam–xanh dương nằm ở mép trái tầng trên, miếng cam hướng lên.",
    "steps": [
     "Tìm góc có ba màu trắng, cam và xanh dương. Chọn cạnh có đúng hai màu cam và xanh dương.",
     "Ghép cặp bằng U′ R U2 R′. Dừng lại khi hai ô cam kề nhau trên đỉnh, hai ô xanh dương kề nhau ở mặt sau.",
     "Lắp cả cặp bằng U′ R U2 R′. Kiểm tra trắng ở dưới, cam ở mặt trước và xanh dương ở mặt phải."
    ],
    "moves": "U' R U2 R' U' R U2 R'"
   },
   {
    "id": "f2l-different",
    "label": "Trắng nhìn ra trước · hai ô trên khác màu",
    "setup": "Khe ở trước–phải. Góc ở ngay trên khe, ô trắng nhìn ra trước và xanh lá hướng lên. Viên cạnh ở mép sau, ô đỏ hướng lên.",
    "steps": [
     "U đưa cạnh từ mép sau sang mép phải.",
     "R cất cạnh. U dời góc trong khi cạnh đứng yên. R′ đưa cạnh lên lại.",
     "U2 đưa góc về trên khe, cạnh sang mép trái.",
     "F′ dời góc sang trái. U′ ghép hai viên ở mép trước. F hạ cả cặp."
    ],
    "moves": "U R U R' U2 F' U' F"
   },
   {
    "id": "f2l-up",
    "label": "Ô trắng hướng lên · cạnh ở mép sau",
    "setup": "Giữ trắng ở dưới, xanh lá trước mặt, đỏ bên phải. viên góc cần tìm là góc trắng–đỏ–xanh lá, viên cạnh là cạnh đỏ–xanh lá.",
    "steps": [
     "Tìm hai viên có cùng màu đỏ và xanh lá. Chúng cùng thuộc khe giữa mặt trước và mặt phải.",
     "Ghép cặp bằng U R U2 R′. Sau nước R, viên cạnh tạm xuống phía sau. U2 đưa góc đến gần cạnh, rồi R′ đưa cả hai lên cùng nhau.",
     "Dừng để nhìn: hai ô đỏ nằm cạnh nhau ở mặt phải, hai ô xanh lá nằm cạnh nhau ở mặt trên.",
     "Lắp vào khe bằng U R U′ R′. Đưa cặp sang bên, mở khe, đưa cặp lại, đóng khe."
    ],
    "moves": "U R U2 R' U R U' R'"
   },
   {
    "id": "f2l-front-turn",
    "label": "Trắng ngửa · ghép bằng F′ và F",
    "setup": "Tâm cam ở trước, xanh dương bên phải. Góc trắng–cam–xanh dương ở trên–sau–trái, trắng ngửa lên. Cạnh ở mép phải, xanh dương hướng lên.",
    "steps": [
     "U đưa cạnh ra mép trước để ô cam bên hông khớp tâm cam.",
     "F′ cất cạnh xuống. U2 đưa góc tới gần cạnh. F đưa cả hai lên thành cặp, ô trắng quay sang phải.",
     "U′ chuyển cặp sang mép phải. F′ mở khe, U đưa cặp vào mặt trước, F hạ cả hai."
    ],
    "moves": "U F' U2 F U' F' U F"
   },
   {
    "id": "f2l-split",
    "label": "Hai viên sát nhau · lệch màu",
    "setup": "Hai ô xanh lá kề nhau trên đỉnh. Nhìn mặt trước sẽ thấy ô trắng của góc kề ô đỏ của cạnh.",
    "steps": [
     "F′ đưa cạnh xuống trong khi góc vẫn ở tầng trên. U dời góc. F đưa cạnh lên lại.",
     "U2 đưa góc về trên khe. Trắng nhìn sang phải, cạnh ở mép sau.",
     "Xử lý bằng thế cơ bản R U R′."
    ],
    "moves": "F' U F U2 R U R'"
   },
   {
    "id": "f2l-trapped",
    "label": "Cạnh kẹt trong khe · đưa lên trước",
    "setup": "Cạnh đã nằm trong khe trước–phải. Góc trắng của cặp đang ở trên, lệch sang trái.",
    "steps": [
     "R mở khe chứa cạnh. U đưa cạnh ra khỏi mặt phải. R′ đóng khe.",
     "U2 đưa góc về trên khe. Bây giờ trắng nhìn sang phải, cạnh ở mép sau.",
     "Dùng thế cơ bản R U R′. Nước R ghép cặp, U đưa cặp về và R′ hạ xuống."
    ],
    "moves": "R U R' U2 R U R'"
   }
  ]
 },
 {
  "id": "beginner",
  "title": "Cơ bản · tầng dưới và tầng giữa",
  "cases": [
   {
    "id": "corner-1",
    "label": "Góc trắng · trắng bên phải",
    "setup": "Tìm viên góc trắng–xanh lá–đỏ (ví dụ). Đưa nó đến vị trí trên, trước, bên phải, ngay phía trên ô đích. Màu trắng của góc hướng sang phải.",
    "steps": [
     "Căn hai màu còn lại của viên góc với hai tâm bên cạnh vị trí đích (không cần đúng hướng ngay).",
     "Giữ nguyên hướng cầm; thực hiện đủ R U R' U'.",
     "Nếu chưa đúng, lặp lại nguyên công thức cho đến khi viên góc trắng nằm đúng. Ví dụ này cần 1 lượt."
    ],
    "moves": "R U R' U'"
   },
   {
    "id": "corner-3",
    "label": "Góc trắng · trắng ở trên",
    "setup": "Tìm viên góc trắng–xanh lá–đỏ (ví dụ). Đưa nó đến vị trí trên, trước, bên phải, ngay phía trên ô đích. Màu trắng của góc hướng lên trên.",
    "steps": [
     "Căn hai màu còn lại của viên góc với hai tâm bên cạnh vị trí đích (không cần đúng hướng ngay).",
     "Giữ nguyên hướng cầm; thực hiện đủ R U R' U'.",
     "Nếu chưa đúng, lặp lại nguyên công thức cho đến khi viên góc trắng nằm đúng. Ví dụ này cần 3 lượt."
    ],
    "moves": "R U R' U' R U R' U' R U R' U'"
   },
   {
    "id": "corner-5",
    "label": "Góc trắng · trắng phía trước",
    "setup": "Tìm viên góc trắng–xanh lá–đỏ (ví dụ). Đưa nó đến vị trí trên, trước, bên phải, ngay phía trên ô đích. Màu trắng của góc hướng ra phía trước.",
    "steps": [
     "Căn hai màu còn lại của viên góc với hai tâm bên cạnh vị trí đích (không cần đúng hướng ngay).",
     "Giữ nguyên hướng cầm; thực hiện đủ R U R' U'.",
     "Nếu chưa đúng, lặp lại nguyên công thức cho đến khi viên góc trắng nằm đúng. Ví dụ này cần 5 lượt."
    ],
    "moves": "R U R' U' R U R' U' R U R' U' R U R' U' R U R' U'"
   },
   {
    "id": "right",
    "label": "Tầng giữa · đưa sang phải",
    "setup": "Tìm một viên cạnh tầng trên không có màu vàng. Xoay U để màu mặt bên trùng tâm mặt trước. Màu ở trên trùng tâm bên phải.",
    "steps": [
     "Ví dụ: viên xanh lá–đỏ. Xanh lá hướng về mặt trước, đỏ ở trên.",
     "Đích là khe cạnh giữa mặt trước và mặt phải.",
     "Giữ nguyên hướng cầm và thực hiện đủ 8 động tác."
    ],
    "moves": "U R U' R' U' F' U F"
   },
   {
    "id": "left",
    "label": "Tầng giữa · đưa sang trái",
    "setup": "Tìm một viên cạnh tầng trên không có màu vàng. Căn màu bên hông với tâm mặt trước. Màu ở trên trùng tâm bên trái.",
    "steps": [
     "Ví dụ: viên xanh lá–cam. Xanh lá hướng về mặt trước, cam ở trên.",
     "Đích là khe cạnh giữa mặt trước và mặt trái.",
     "Giữ nguyên hướng cầm và thực hiện đủ 8 động tác."
    ],
    "moves": "U' L' U L U F U' F'"
   },
   {
    "id": "eject",
    "label": "Tầng giữa · cạnh bị kẹt",
    "setup": "Nếu tầng trên chỉ còn cạnh vàng nhưng tầng giữa chưa đúng, có cạnh nằm sai chỗ hoặc bị lật ngược.",
    "steps": [
     "Đặt khe sai ở trước–phải, giữ trắng dưới và vàng trên.",
     "Dùng công thức đưa cạnh sang phải để đẩy viên sai ra tầng trên.",
     "Tìm lại cạnh không vàng, căn với tâm rồi áp dụng trường hợp trái/phải."
    ],
    "moves": "U R U' R' U' F' U F"
   }
  ]
 },
 {
  "id": "yellow",
  "title": "Tầng trên · cách cơ bản",
  "cases": [
   {
    "id": "dot",
    "label": "Thập vàng · dấu chấm",
    "setup": "Nếu cả bốn viên cạnh đều không có vàng hướng lên, bạn đang ở trường hợp dấu chấm. Các góc có thể có màu vàng: cứ bỏ qua.",
    "steps": [
     "Thực hiện công thức F R U R' U' F' một lượt.",
     "Nếu được chữ L, căn L về phía sau và trái. Trong ví dụ này dùng U2.",
     "Thực hiện lại công thức để được đường ngang, rồi thêm một lượt để tạo dấu thập."
    ],
    "moves": "F R U R' U' F' U2 F R U R' U' F' F R U R' U' F'"
   },
   {
    "id": "L",
    "label": "Thập vàng · chữ L",
    "setup": "Nhìn từ trên xuống, giữ hai cạnh vàng ở phía sau và bên trái (góc trên-trái của sơ đồ).",
    "steps": [
     "Thực hiện công thức F R U R' U' F'.",
     "Kiểm tra đường thẳng vàng nằm ngang (trái–phải). Căn U nếu cần.",
     "Thực hiện công thức lần nữa."
    ],
    "moves": "F R U R' U' F' F R U R' U' F'"
   },
   {
    "id": "line",
    "label": "Thập vàng · đường ngang",
    "setup": "Nếu có hai cạnh vàng đối diện nhau, xoay U cho đường vàng nằm ngang từ trái sang phải.",
    "steps": [
     "Giữ mặt vàng ở trên.",
     "Thực hiện đủ công thức 6 động tác một lượt."
    ],
    "moves": "F R U R' U' F'"
   },
   {
    "id": "adjacent",
    "label": "Cạnh vàng · hai cạnh liền nhau",
    "setup": "Xoay U để tìm hai cạnh đúng màu tâm nằm cạnh nhau. Xoay cả khối (vẫn giữ vàng ở trên) để hai cạnh đúng nằm ở mặt phải và mặt sau.",
    "steps": [
     "Hai cạnh trước và trái đang cần đổi chỗ.",
     "Thực hiện đủ công thức 8 động tác. Lưu ý U cuối cùng cũng là một phần công thức.",
     "Kiểm tra cả bốn cạnh vàng với tâm các mặt bên."
    ],
    "moves": "R U R' U R U2 R' U"
   },
   {
    "id": "opposite",
    "label": "Cạnh vàng · hai cạnh đối diện",
    "setup": "Xoay U để tìm hai cạnh đúng. Nếu chúng đối diện nhau (ví dụ trước và sau), giữ vàng ở trên.",
    "steps": [
     "Thực hiện công thức đổi cạnh một lần.",
     "Xoay U để tìm cặp cạnh đúng liền nhau. Ví dụ này dùng U'.",
     "Xoay cả khối để cặp đúng ở mặt phải và sau, rồi dùng trường hợp Hai cạnh liền nhau."
    ],
    "moves": "R U R' U R U2 R' U U'"
   },
   {
    "id": "one",
    "label": "Góc vàng · có góc đúng",
    "setup": "Tìm viên góc có đúng ba màu của ba ô giữa quanh nó. Ví dụ, viên vàng–đỏ–xanh lá đúng chỗ khi nằm giữa ba mặt đó, dù miếng vàng còn nhìn sang bên.",
    "steps": [
     "Giữ mặt vàng ở trên. Xoay cả khối trong tay để góc ✓ nằm giữa mặt trên, mặt trước và mặt phải.",
     "Chạy đủ 8 nước. Ba góc có số 1, 2, 3 sẽ đổi chỗ cho nhau. Góc ✓ có thể di chuyển trong lúc xoay, rồi về chỗ cũ khi hết 8 nước.",
     "So lại ba màu của cả bốn góc. Nếu ba góc kia vẫn sai chỗ, giữ cách cầm đó và chạy thêm một lượt."
    ],
    "moves": "U R U' L' U R' U' L"
   },
   {
    "id": "none",
    "label": "Góc vàng · không có góc đúng",
    "setup": "So ba màu của mỗi viên góc với ba ô giữa quanh nó. Nếu cả bốn viên đều sai chỗ, giữ mặt vàng ở trên và chọn mặt nào nhìn về bạn cũng được.",
    "steps": [
     "Chạy hết 8 nước một lần để đưa một góc về đúng chỗ.",
     "Tìm góc có đủ ba màu của ba ô giữa quanh nó. Trong ví dụ, góc này có dấu ✓ sau khi xoay.",
     "Xoay cả khối để góc ✓ nằm ở phía gần bạn, bên tay phải. Chọn Có góc đúng và làm tiếp."
    ],
    "moves": "U R U' L' U R' U' L"
   }
  ]
 },
 {
  "id": "oll",
  "title": "OLL · mặt vàng",
  "cases": [
   {
    "id": "sune",
    "label": "1 góc vàng · Sune",
    "setup": "Một góc vàng hướng lên ở phía sau bên trái. Miếng vàng của góc trước–phải nhìn ra mặt trước.",
    "steps": [
     "Giữ tâm vàng ở trên. So các ô vàng trên đỉnh và ở hàng trên của bốn mặt bên với hình mẫu.",
     "Xoay tầng trên để khớp hướng của mẫu, sau đó thực hiện đủ công thức."
    ],
    "moves": "R U R' U R U2 R'"
   },
   {
    "id": "antisune",
    "label": "1 góc vàng · Anti-Sune",
    "setup": "Một góc vàng hướng lên ở phía sau bên phải. Miếng vàng của góc trước–phải nhìn sang bên phải.",
    "steps": [
     "Giữ tâm vàng ở trên. So các ô vàng trên đỉnh và ở hàng trên của bốn mặt bên với hình mẫu.",
     "Xoay tầng trên để khớp hướng của mẫu, sau đó thực hiện đủ công thức."
    ],
    "moves": "R U2 R' U' R U' R'"
   },
   {
    "id": "oll-h",
    "label": "0 góc vàng · hai cặp đối diện",
    "setup": "Bên phải có hai miếng vàng ở hai đầu hàng trên. Bên trái cũng có hai miếng vàng.",
    "steps": [
     "Giữ tâm vàng ở trên. So các ô vàng trên đỉnh và ở hàng trên của bốn mặt bên với hình mẫu.",
     "Xoay tầng trên để khớp hướng của mẫu, sau đó thực hiện đủ công thức."
    ],
    "moves": "R U R' U R U' R' U R U2 R'"
   },
   {
    "id": "oll-pi",
    "label": "0 góc vàng · một cặp bên",
    "setup": "Hai miếng vàng nằm ở hai đầu hàng trên của mặt trái. Dùng hình mẫu để căn cả hai miếng vàng còn lại.",
    "steps": [
     "Giữ tâm vàng ở trên. So các ô vàng trên đỉnh và ở hàng trên của bốn mặt bên với hình mẫu.",
     "Xoay tầng trên để khớp hướng của mẫu, sau đó thực hiện đủ công thức."
    ],
    "moves": "R U2 R2 U' R2 U' R2 U2 R"
   },
   {
    "id": "oll-u",
    "label": "2 góc vàng · hai ô vàng nhìn về bạn",
    "setup": "Hai góc phía sau hướng vàng lên. Hai miếng vàng còn lại nhìn ra mặt trước.",
    "steps": [
     "Giữ tâm vàng ở trên. So các ô vàng trên đỉnh và ở hàng trên của bốn mặt bên với hình mẫu.",
     "Xoay tầng trên để khớp hướng của mẫu, sau đó thực hiện đủ công thức."
    ],
    "moves": "R2 D R' U2 R D' R' U2 R'"
   },
   {
    "id": "oll-diagonal",
    "label": "2 góc vàng · nằm chéo nhau",
    "setup": "Hai góc hướng vàng lên nằm chéo nhau. Căn để một góc vàng ở trước–phải và một góc vàng ở sau–trái.",
    "steps": [
     "Giữ tâm vàng ở trên. So các ô vàng trên đỉnh và ở hàng trên của bốn mặt bên với hình mẫu.",
     "Xoay tầng trên để khớp hướng của mẫu, sau đó thực hiện đủ công thức."
    ],
    "moves": "R U R' U R U2 R' U2 R U2 R' U' R U' R'"
   },
   {
    "id": "oll-t",
    "label": "2 góc vàng · hai ô vàng nhìn ra hai phía",
    "setup": "Hai góc bên phải hướng vàng lên. Hai miếng vàng còn lại nhìn ra mặt trước và mặt sau.",
    "steps": [
     "Giữ tâm vàng ở trên. So các ô vàng trên đỉnh và ở hàng trên của bốn mặt bên với hình mẫu.",
     "Xoay tầng trên để khớp hướng của mẫu, sau đó thực hiện đủ công thức."
    ],
    "moves": "R U R' U R U2 R' U' R U2 R' U' R U' R'"
   }
  ]
 },
 {
  "id": "pll",
  "title": "PLL · xếp tầng trên",
  "cases": [
   {
    "id": "pll-adjacent",
    "label": "Góc · Có một mặt với hai góc cùng màu",
    "setup": "Tìm mặt bên có hai ô góc cùng màu. Xoay cả khối, vẫn giữ vàng ở trên, để cặp cùng màu ở bên trái.",
    "steps": [
     "Để mặt vàng ở trên. Chỉ xét hai ô ở hai đầu của hàng trên mỗi mặt bên.",
     "Cầm đúng hướng và chạy đủ công thức. Nếu cần, xoay tầng trên để màu hai góc trên mỗi mặt trùng ô giữa của mặt đó."
    ],
    "moves": "R U R' U' R' F R2 U' R' U' R U R' F'"
   },
   {
    "id": "pll-diagonal",
    "label": "Góc · Chưa có mặt nào có hai góc cùng màu",
    "setup": "Nếu cả bốn mặt bên đều có hai ô góc khác màu, giữ vàng ở trên và chọn mặt trước bất kỳ.",
    "steps": [
     "Để mặt vàng ở trên. Chỉ xét hai ô ở hai đầu của hàng trên mỗi mặt bên.",
     "Cầm đúng hướng và chạy đủ công thức. Nếu cần, xoay tầng trên để màu hai góc trên mỗi mặt trùng ô giữa của mặt đó."
    ],
    "moves": "F R U' R' U' R U R' F' R U R' U' R' F R F'"
   },
   {
    "id": "pll-ua",
    "label": "Cạnh · Một cạnh đúng · mặt trước cần sang phải",
    "setup": "Giữ cạnh đã đúng ở mặt sau. Nếu màu của ô giữa hàng trên mặt trước khớp tâm bên phải, chọn mẫu này.",
    "steps": [
     "Căn bốn góc cho khớp màu ô giữa trước. Giữ mặt vàng ở trên.",
     "Nhìn ô giữa hàng trên ở mỗi mặt bên. So với ô giữa của mặt đó để biết viên nào cần di chuyển.",
     "Cầm đúng hướng theo mẫu, rồi làm trọn công thức."
    ],
    "moves": "R U' R U R U R U' R' U' R2"
   },
   {
    "id": "pll-ub",
    "label": "Cạnh · Một cạnh đúng · mặt trước cần sang trái",
    "setup": "Giữ cạnh đã đúng ở mặt sau. Nếu màu của ô giữa hàng trên mặt trước khớp tâm bên trái, chọn mẫu này.",
    "steps": [
     "Căn bốn góc cho khớp màu ô giữa trước. Giữ mặt vàng ở trên.",
     "Nhìn ô giữa hàng trên ở mỗi mặt bên. So với ô giữa của mặt đó để biết viên nào cần di chuyển.",
     "Cầm đúng hướng theo mẫu, rồi làm trọn công thức."
    ],
    "moves": "R2 U R U R' U' R' U' R' U R'"
   },
   {
    "id": "pll-h",
    "label": "Cạnh · Bốn cạnh lệch · đổi chỗ đối diện",
    "setup": "Cạnh trước cần sang sau và cạnh trái cần sang phải. Mẫu dùng hai lượt đổi cạnh và một nước căn ở giữa.",
    "steps": [
     "Căn bốn góc cho khớp màu ô giữa trước. Giữ mặt vàng ở trên.",
     "Nhìn ô giữa hàng trên ở mỗi mặt bên. So với ô giữa của mặt đó để biết viên nào cần di chuyển.",
     "Cầm đúng hướng theo mẫu, rồi làm trọn công thức."
    ],
    "moves": "R U' R U R U R U' R' U' R2 U R U' R U R U R U' R' U' R2 U'"
   },
   {
    "id": "pll-z",
    "label": "Cạnh · Bốn cạnh lệch · đổi chỗ liền nhau",
    "setup": "Cầm sao cho cạnh trước cần sang phải, còn cạnh sau cần sang trái. Mẫu dùng hai lượt đổi cạnh.",
    "steps": [
     "Căn bốn góc cho khớp màu ô giữa trước. Giữ mặt vàng ở trên.",
     "Nhìn ô giữa hàng trên ở mỗi mặt bên. So với ô giữa của mặt đó để biết viên nào cần di chuyển.",
     "Cầm đúng hướng theo mẫu, rồi làm trọn công thức."
    ],
    "moves": "R U' R U R U R U' R' U' R2 U' R U' R U R U R U' R' U' R2 U"
   }
  ]
 }
];
