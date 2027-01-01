//=============================================================================
// Astra.js
//=============================================================================
/*:
 * @plugindesc Giao diện và hiệu ứng riêng của "Astra và phi hành gia".
 *
 * @param Ten chan dung
 * @desc Tên hiện trên khung thoại theo file chân dung. Dạng File=Tên, cách nhau bằng dấu phẩy.
 * @default Astra=Astra,Harris=Harris,Takeru=Takeru,Jarvis=Jarvis,Molly=Molly,PhiHanhGia=Phi hành gia,Ba=Ba,Astra_Be=Astra
 *
 * @param Giong noi
 * @desc Độ cao tiếng "bíp" khi nói, 100 là bình thường. Dạng File=Số.
 * @default Astra=112,Harris=63,Takeru=84,Jarvis=42,Molly=100,PhiHanhGia=21,Ba=32,Astra_Be=150
 *
 * @param Hinh rung
 * @desc Những hình (pictures) có thêm bản _2 và _3 để nét chì rung nhẹ.
 * @default NganKeo,MocKhoa,HoDen,PhacThao,CoTich_1,CoTich_2,CoTich_3,CoTich_4,Tranh_guong,Tranh_bien,Tranh_nem,Tranh_mu,Tranh_san,Tranh_dien,Tranh_cua,Tranh_duong_harris,Tranh_duong_takeru,Tranh_duong_molly,Tranh_duong_jarvis
 *
 * @param Cau noi doi
 * @desc Tám câu Astra nói khi bị nhìn, cách nhau bằng dấu |
 * @default Đùa thôi mà!|Tớ thiếu ngủ ấy.|Không có gì đâu.|Ai đói không?|Thật, tớ ổn.|Nhìn gì ghê vậy.|Quên đi nha.|Haha.
 *
 * @help
 * ============ KHUNG THOẠI ============
 * Chọn chân dung (Face) trong lệnh Show Text là đủ: tên và khung ảnh tự hiện.
 * 8 nét mặt trong mỗi tờ, theo thứ tự:
 *   1 bình thường  2 cười  3 lo  4 buồn  5 hoảng  6 trống rỗng  7 lạnh  8 nhắm mắt
 * Người không có chân dung: viết  \n<Tên>  ở đầu câu.
 * Câu dài quá sẽ tự xuống dòng.
 *
 * Nếu lệnh Show Choices đứng ngay sau Show Text, các lựa chọn nằm chung khung.
 * Lựa chọn bắt đầu bằng dấu  ~  là câu Astra không nói ra được:
 * bấm vào thì nó mờ đi, người chơi phải chọn câu khác.
 *
 * \TEN[n] : đổi biến số n (1 đến 4) thành Harris, Takeru, Jarvis, Molly.
 *
 * ============ LỆNH PLUGIN ============
 *   MucTieu Chuẩn bị đi học     hiện mục tiêu ở góc trái
 *   MucTieu                     xoá mục tiêu
 *   TiengDong cốc 40 30         chữ bật lên ở 40% ngang, 30% dọc màn hình
 *   DiToi 3 4                   Astra tự đi tới ô (3,4)
 *   AnhMat                      cảnh mọi người nhìn Astra
 *   TuLuu                       tự lưu vào ô 1
 *   DienThoai MO                mở điện thoại
 *   DienThoai MO Takeru 2:14    mở khung chat với Takeru, đồng hồ 2:14
 *   DienThoai NHAP câu chữ      câu đang gõ dở
 *   DienThoai TOI câu chữ       tin của Astra
 *   DienThoai HO câu chữ        tin của người kia
 *   DienThoai DANGNHAP          hiện ba chấm
 *   DienThoai DONG              cất điện thoại
 *
 * ============ GHI CHÚ (NOTE) ============
 * Ở sự kiện:  <rong:4x2>    sự kiện rộng 4 ô, cao 2 ô (tính từ góc trên trái)
 * Ở bản đồ:   <phanChieu>   nhân vật đứng trong nước, có bóng phản chiếu
 *             <rung>        nền có thêm bản _2 và _3 để chuyển động
 */
(function() {
    'use strict';
    var P = PluginManager.parameters('Astra');
    var bang = function(s) { var o = {}; String(s || '').split(',').forEach(function(p) { var k = p.split('='); if (k[1]) o[k[0].trim()] = k[1].trim(); }); return o; };
    var TEN = bang(P['Ten chan dung']), GIONG = bang(P['Giong noi']);
    var RUNG = String(P['Hinh rung'] || '').split(',').map(function(s) { return s.trim(); });
    var DOI = String(P['Cau noi doi'] || '').split('|');
    var BAN = ['', 'Harris', 'Takeru', 'Jarvis', 'Molly'];
    var nhip = function() { return Math.floor(Graphics.frameCount / 17) % 3; };
    var se = function(name, pitch, volume) { AudioManager.playStaticSe({ name: name, volume: volume || 90, pitch: pitch || 100, pan: 0 }); };
    var khung = function(b, x, y, w, h) { b.fillRect(x, y, w, h, '#000'); b.fillRect(x + 3, y + 3, w - 6, h - 6, '#fff'); b.fillRect(x + 6, y + 6, w - 12, h - 12, '#000'); };
    var chu = function(b, size, color) { b.fontFace = 'GameFont'; b.fontSize = size; b.outlineWidth = 0; b.textColor = color || '#fff'; };

    //--- Cửa sổ: nền đen đặc, chữ không viền -------------------------------------
    Window_Base.prototype.standardBackOpacity = function() { return 255; };
    Window_Base.prototype.standardFontSize = function() { return 27; };
    var _reset = Window_Base.prototype.resetFontSettings;
    Window_Base.prototype.resetFontSettings = function() { _reset.call(this); this.contents.outlineWidth = 0; };
    var _convert = Window_Base.prototype.convertEscapeCharacters;
    Window_Base.prototype.convertEscapeCharacters = function(text) {
        text = text.replace(/\\TEN\[(\d+)\]/gi, function(_, n) { return BAN[$gameVariables.value(Number(n))] || ''; });
        return _convert.call(this, text);
    };

    //--- Con trỏ bàn tay, chạm một lần là chọn -----------------------------------
    var chuot = { x: 0, y: 0, moved: false };
    document.addEventListener('mousemove', function(e) { chuot.x = Graphics.pageToCanvasX(e.pageX); chuot.y = Graphics.pageToCanvasY(e.pageY); chuot.moved = true; });
    var _cmdInit = Window_Command.prototype.initialize;
    Window_Command.prototype.initialize = function(x, y) {
        this._tay = new Sprite(ImageManager.loadSystem('BanTay'));
        this._tay.scale.x = this._tay.scale.y = 0.46;
        this._tay.visible = false;
        _cmdInit.call(this, x, y);
        this.addChild(this._tay);
    };
    Window_Command.prototype.itemRectForText = function(index) { var r = this.itemRect(index); r.x += 42; r.width -= 48; return r; };
    Window_Command.prototype.updateCursor = function() { this.setCursorRect(0, 0, 0, 0); };
    var _cmdUpdate = Window_Command.prototype.update;
    Window_Command.prototype.update = function() {
        if (this.active && chuot.moved && this.isOpen() && this.visible) {
            var i = this.hitTest(this.canvasToLocalX(chuot.x), this.canvasToLocalY(chuot.y));
            if (i >= 0 && i !== this.index() && !this.isRefused(i)) { this.select(i); SoundManager.playCursor(); }
        }
        _cmdUpdate.call(this);
        if (this._tay) {
            var show = this.index() >= 0 && this.isOpen() && this.active;
            this._tay.visible = show;
            if (show) {
                var r = this.itemRect(this.index());
                this._tay.x = this.padding + r.x + 4 - (Math.floor(Graphics.frameCount / 18) % 2) * 4;
                this._tay.y = this.padding + r.y + (r.height - 20) / 2;
            }
        }
    };
    Window_Command.prototype.isRefused = function() { return false; };
    Window_Command.prototype.onTouch = function(triggered) {
        if (!triggered) return;
        var i = this.hitTest(this.canvasToLocalX(TouchInput.x), this.canvasToLocalY(TouchInput.y));
        if (i >= 0) { this.select(i); if (this.isTouchOkEnabled()) this.processOk(); }
    };
    var _sceneUpdate = SceneManager.updateScene;
    SceneManager.updateScene = function() { _sceneUpdate.call(this); chuot.moved = false; };

    //--- Khung thoại -------------------------------------------------------------
    function Window_Nho() { this.initialize.apply(this, arguments); }   // khung tên / khung ảnh
    Window_Nho.prototype = Object.create(Window_Base.prototype);
    Window_Nho.prototype.constructor = Window_Nho;
    Window_Nho.prototype.standardPadding = function() { return 6; };
    Window_Nho.prototype.setName = function(name) {
        if (this._name === name) return;
        this._name = name;
        if (!name) return;
        this.width = Math.ceil(this.textWidth(name)) + 44; this.height = 46;
        this.createContents(); this.resetFontSettings();
        this.contents.drawText(name, 0, 0, this.contents.width, 32, 'center');
    };
    Window_Nho.prototype.setFace = function(name, index) {
        this._face = name; this._faceIndex = index;
        if (!name) return;
        if (!this._anh) { this._anh = new Sprite(); this._anh.x = this._anh.y = 6; this.addChild(this._anh); }
        this._tam = [0, 1, 2].map(function(i) { return ImageManager.loadFace(name + (i ? '_' + (i + 1) : '')); });
    };
    Window_Nho.prototype.updateFace = function() {
        if (!this._face || !this._anh) return;
        var i = this._faceIndex;
        if (i === 0 && this._face !== 'PhiHanhGia' && this._face !== 'Ba' && Graphics.frameCount % 260 < 8) i = 7;   // chớp mắt
        this._anh.bitmap = this._tam[nhip()];
        this._anh.setFrame(i % 4 * 144, Math.floor(i / 4) * 144, 144, 144);
    };

    var _msgSub = Window_Message.prototype.createSubWindows;
    Window_Message.prototype.createSubWindows = function() {
        _msgSub.call(this);
        this._tenWindow = new Window_Nho(0, 0, 100, 46);
        this._anhWindow = new Window_Nho(0, 0, 156, 156);
        this._tenWindow.openness = this._anhWindow.openness = 0;
        this.addChild(this._choiceWindow);
        AudioManager.loadStaticSe({ name: 'GiongNoi', volume: 90, pitch: 100, pan: 0 });
    };
    Window_Message.prototype.subWindows = function() { return [this._goldWindow, this._numberWindow, this._itemWindow, this._tenWindow, this._anhWindow]; };
    Window_Message.prototype.windowWidth = function() { return Graphics.boxWidth - 16; };
    Window_Message.prototype.numVisibleRows = function() { return this._rows || 3; };
    Window_Message.prototype.chiaDong = function(text) {
        var self = this, max = this.contents.width - 12;
        return text.split('\n').map(function(line) {
            var out = '', cur = '';
            line.split(' ').forEach(function(w) {
                var t = cur ? cur + ' ' + w : w;
                if (cur && self.textWidth(t.replace(/\x1b\w+(\[\d+\])?/g, '')) > max) { out += cur + '\n'; cur = w; } else cur = t;
            });
            return out + cur;
        }).join('\n');
    };
    Window_Message.prototype.startMessage = function() {
        var face = $gameMessage.faceName(), name = TEN[face] || '';
        var text = this.convertEscapeCharacters($gameMessage.allText()).replace(/\x1bn<([^>]*)>\n?/i, function(_, n) { name = n; return ''; });
        this.resetFontSettings();
        text = this.chiaDong(text);
        this._dong = text.split('\n').length;
        this._rows = Math.max($gameMessage.background() === 2 ? 1 : 3, this._dong + ($gameMessage.isChoice() ? $gameMessage.choices().length : 0));
        this._giong = Number(GIONG[face] || (name ? 140 : 75));
        this.height = this.windowHeight(); this.createContents();
        this._textState = { index: 0, text: text };
        this.newPage(this._textState);
        this._tenWindow.setName(name); this._anhWindow.setFace(face, $gameMessage.faceIndex());
        this._coTen = !!name; this._coAnh = !!face;
        this.updatePlacement(); this.updateBackground(); this.open();
    };
    Window_Message.prototype.loadMessageFace = function() {};
    Window_Message.prototype.drawMessageFace = function() {};
    Window_Message.prototype.giua = function(state) {   // chữ trên nền đen thì canh giữa
        if ($gameMessage.background() !== 2) return 0;
        var line = state.text.slice(state.index).split('\n')[0];
        return Math.max(0, (this.contents.width - this.textWidth(line)) / 2);
    };
    Window_Message.prototype.newLineX = function() { return this._textState ? this.giua(this._textState) : 0; };
    var _newLine = Window_Message.prototype.processNewLine;
    Window_Message.prototype.processNewLine = function(state) { _newLine.call(this, state); state.x = this.giua(state); };
    var _clear = Window_Message.prototype.clearFlags;
    Window_Message.prototype.clearFlags = function() { _clear.call(this); this._textSpeed = 1; this._soChu = 0; };
    var _normal = Window_Message.prototype.processNormalCharacter;
    Window_Message.prototype.processNormalCharacter = function(state) {
        var c = state.text[state.index];
        if (!this._showFast && this._soChu++ % 3 === 0 && c !== ' ') se('GiongNoi', this._giong + (this._soChu * 7 % 5) * 3, 40);
        _normal.call(this, state);
    };
    Window_Message.prototype.updatePlacement = function() {
        this._positionType = $gameMessage.positionType();
        this.x = 8;
        this.y = this._positionType === 1 ? (Graphics.boxHeight - this.height) / 2 : this._positionType === 0 ? 8 : Graphics.boxHeight - this.height - 8;
        this._goldWindow.y = 0;
        var above = this.y > 170;
        this._tenWindow.x = this.x; this._tenWindow.y = above ? this.y - this._tenWindow.height - 4 : this.y + this.height + 4;
        this._anhWindow.x = this.x + this.width - 156; this._anhWindow.y = above ? this.y - 160 : this.y + this.height + 4;
    };
    var _msgUpdate = Window_Message.prototype.update;
    Window_Message.prototype.update = function() {
        _msgUpdate.call(this);
        this._tenWindow.openness = this._coTen ? this.openness : 0;
        this._anhWindow.openness = this._coAnh ? this.openness : 0;
        this._anhWindow.updateFace();
        if (this._anhWindow._anh) this._anhWindow._anh.visible = this._anhWindow.openness >= 255;
    };
    Window_Message.prototype._refreshPauseSign = function() {
        Window_Base.prototype._refreshPauseSign.call(this);
        this._windowPauseSignSprite.move(this._width - 30, this._height - 10);
    };

    //--- Lựa chọn nằm trong khung thoại ------------------------------------------
    Window_ChoiceList.prototype.start = function() {
        this._mo = {};
        this.updatePlacement(); this.updateBackground(); this.refresh(); this.selectDefault();
        this.openness = 255; this.open(); this.activate();
    };
    Window_ChoiceList.prototype.windowWidth = function() { return Graphics.boxWidth - 16; };
    Window_ChoiceList.prototype.updatePlacement = function() {
        var m = this._messageWindow, rows = $gameMessage.hasText() ? (m._dong || 0) : 0;
        this.width = this.windowWidth(); this.height = this.fittingHeight($gameMessage.choices().length);
        this.x = 0; this.y = rows * this.lineHeight();
        if ($gameMessage.background() === 2) { this.width = 300; this.x = (m.width - 300) / 2; }
    };
    Window_ChoiceList.prototype.updateBackground = function() { this.setBackgroundType(2); };
    Window_ChoiceList.prototype.hideBackgroundDimmer = function() {};
    Window_ChoiceList.prototype.isRefused = function(i) { return !!(this._mo && this._mo[i]); };
    Window_ChoiceList.prototype.drawItem = function(index) {
        var r = this.itemRectForText(index), t = this.commandName(index);
        this.resetFontSettings();
        this.changePaintOpacity(true);
        this.contents.paintOpacity = this.isRefused(index) ? 50 : index === this.index() ? 255 : 170;
        this.drawTextEx2(t.replace(/^~/, ''), r.x, r.y, r.width);
        if (this.isRefused(index)) this.contents.fillRect(r.x, r.y + 20, this.textWidth(t), 2, '#fff');
        this.contents.paintOpacity = 255;
    };
    Window_ChoiceList.prototype.drawTextEx2 = function(t, x, y, w) { this.contents.drawText(this.convertEscapeCharacters(t), x, y, w, this.lineHeight()); };
    var _choiceSelect = Window_ChoiceList.prototype.select;
    Window_ChoiceList.prototype.select = function(i) {
        var old = this.index();
        if (i >= 0 && this.isRefused(i)) { var n = this.maxItems(), d = i >= old ? 1 : n - 1; for (var k = 0; k < n && this.isRefused(i); k++) i = (i + d) % n; }
        _choiceSelect.call(this, i);
        if (old !== i && this.contents) { this.contents.clear(); this.drawAllItems(); }
    };
    var _choiceOk = Window_ChoiceList.prototype.processOk;
    Window_ChoiceList.prototype.processOk = function() {
        var i = this.index();
        if (this.isRefused(i)) return;
        if (this.commandName(i)[0] === '~') {
            this._mo[i] = true; se('KhongDuoc');
            this.updateInputData(); this.select(i); this.contents.clear(); this.drawAllItems();
            return;
        }
        _choiceOk.call(this);
    };

    //--- Màn hình chính và menu ---------------------------------------------------
    Window_TitleCommand.prototype.windowWidth = function() { return 640; };
    Window_TitleCommand.prototype.maxCols = function() { return 3; };
    Window_TitleCommand.prototype.numVisibleRows = function() { return 1; };
    Window_TitleCommand.prototype.updatePlacement = function() { this.x = (Graphics.boxWidth - this.width) / 2; this.y = Graphics.boxHeight - this.height - 20; };
    Window_MenuCommand.prototype.makeCommandList = function() {
        this.addCommand('Chơi tiếp', 'dong');
        this.addCommand(TextManager.save, 'save', this.isSaveEnabled());
        this.addCommand(TextManager.options, 'options');
        this.addCommand(TextManager.toTitle, 'gameEnd');
    };
    Window_MenuCommand.prototype.windowWidth = function() { return 300; };
    Scene_Menu.prototype.create = function() {
        Scene_MenuBase.prototype.create.call(this);
        var w = this._commandWindow = new Window_MenuCommand(0, 0);
        w.x = (Graphics.boxWidth - w.width) / 2; w.y = (Graphics.boxHeight - w.height) / 2;
        w.setHandler('dong', this.popScene.bind(this)); w.setHandler('cancel', this.popScene.bind(this));
        w.setHandler('save', this.commandSave.bind(this)); w.setHandler('options', this.commandOptions.bind(this));
        w.setHandler('gameEnd', this.commandGameEnd.bind(this));
        this.addWindow(w);
    };
    Scene_Menu.prototype.start = function() { Scene_MenuBase.prototype.start.call(this); };
    Window_Options.prototype.makeCommandList = function() { this.addCommand(TextManager.alwaysDash, 'alwaysDash'); this.addCommand(TextManager.bgmVolume, 'bgmVolume'); this.addCommand(TextManager.seVolume, 'seVolume'); };
    Window_Options.prototype.onTouch = Window_Selectable.prototype.onTouch;
    Window_Options.prototype.booleanStatusText = function(v) { return v ? 'Bật' : 'Tắt'; };

    //--- Bản đồ nhỏ hơn màn hình: viền đen quanh phòng -----------------------------
    var _lower = Spriteset_Map.prototype.createLowerLayer;
    Spriteset_Map.prototype.createLowerLayer = function() { _lower.call(this); this._vien = new PIXI.Graphics(); this._baseSprite.addChild(this._vien); };
    var _ssUpdate = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _ssUpdate.call(this);
        var x = Math.round(-$gameMap.displayX() * 48), y = Math.round(-$gameMap.displayY() * 48), w = $gameMap.width() * 48, h = $gameMap.height() * 48, W = Graphics.width, H = Graphics.height, k = [x, y, w, h].join();
        if (this._vienKey === k) return;
        this._vienKey = k;
        var g = this._vien; g.clear(); g.beginFill(0);
        if (y > 0) g.drawRect(0, 0, W, y);
        if (y + h < H) g.drawRect(0, y + h, W, H - y - h);
        if (x > 0) g.drawRect(0, 0, x, H);
        if (x + w < W) g.drawRect(x + w, 0, W - x - w, H);
        g.endFill();
    };
    var _para = Spriteset_Map.prototype.updateParallax;
    Spriteset_Map.prototype.updateParallax = function() {
        _para.call(this);
        if ($dataMap && $dataMap.meta && $dataMap.meta.rung && this._parallaxName) {
            if (this._rungTen !== this._parallaxName) { var n = this._rungTen = this._parallaxName; this._rungAnh = [n, n + '_2', n + '_3'].map(function(s) { return ImageManager.loadParallax(s); }); }
            var b = this._rungAnh[Math.floor(Graphics.frameCount / 30) % 3];
            if (b.isReady() && this._parallax.bitmap !== b) this._parallax.bitmap = b;
        }
    };

    //--- Hình có nét rung -----------------------------------------------------------
    var _picLoad = Sprite_Picture.prototype.loadBitmap;
    Sprite_Picture.prototype.loadBitmap = function() {
        _picLoad.call(this);
        var n = this._pictureName;
        this._rung = RUNG.indexOf(n) >= 0 ? [n, n + '_2', n + '_3'].map(function(s) { return ImageManager.loadPicture(s); }) : null;
    };
    var _picUpdate = Sprite_Picture.prototype.update;
    Sprite_Picture.prototype.update = function() { _picUpdate.call(this); if (this._rung && this._pictureName) { var b = this._rung[nhip()]; if (b.isReady()) this.bitmap = b; } };

    //--- Sự kiện nhiều ô --------------------------------------------------------------
    var _evPos = Game_Event.prototype.pos;
    Game_Event.prototype.pos = function(x, y) {
        if (this._rong === undefined) { var m = /^(\d+)x(\d+)$/.exec(String((this.event().meta || {}).rong || '').trim()); this._rong = m ? [Number(m[1]), Number(m[2])] : null; }
        if (!this._rong) return _evPos.call(this, x, y);
        return x >= this._x && y >= this._y && x < this._x + this._rong[0] && y < this._y + this._rong[1];
    };

    //--- Đứng trong nước ----------------------------------------------------------------
    var _charFrame = Sprite_Character.prototype.updateCharacterFrame;
    Sprite_Character.prototype.updateCharacterFrame = function() {
        _charFrame.call(this);
        var wet = $dataMap && $dataMap.meta && $dataMap.meta.phanChieu && !this._character.isObjectCharacter() && this._characterName;
        if (!wet) { if (this._soi) this._soi.visible = false; this.pivot.y = 0; return; }
        var f = this._frame, h = Math.floor(this.patternHeight() * 0.84);
        this.pivot.y = this.patternHeight() - h;
        this.setFrame(f.x, f.y, f.width, h);
        if (!this._soi) { this._soi = new Sprite(); this._soi.anchor.x = 0.5; this._soi.anchor.y = 1; this._soi.scale.y = -1; this._soi.opacity = 72; this.addChild(this._soi); }
        this._soi.visible = true; this._soi.bitmap = this.bitmap; this._soi.setFrame(f.x, f.y, f.width, h);
        this._soi.x = Math.round(Math.sin(Graphics.frameCount / 20));
    };

    //--- Lớp vẽ riêng: mục tiêu, điện thoại, tiếng động, ánh mắt ---------------------------
    function Lop() { this.initialize.apply(this, arguments); }
    Lop.prototype = Object.create(Sprite.prototype);
    Lop.prototype.constructor = Lop;
    Lop.prototype.initialize = function() {
        Sprite.prototype.initialize.call(this);
        this._mt = new Sprite(new Bitmap(560, 44)); this._mt.x = this._mt.y = 8; this.addChild(this._mt);
        this._dt = new Sprite(new Bitmap(460, 388)); this._dt.x = (Graphics.boxWidth - 460) / 2; this._dt.y = 8; this.addChild(this._dt);
        this._chu = [];
    };
    Lop.prototype.update = function() {
        Sprite.prototype.update.call(this);
        var t = $gameSystem._mucTieu || '', s = t ? SceneManager._scene._messageWindow.convertEscapeCharacters(t) : '';
        if (s !== this._mtChu) {
            this._mtChu = s; var b = this._mt.bitmap; b.clear();
            if (s) { chu(b, 22); var w = Math.ceil(b.measureTextWidth(s)) + 32; khung(b, 0, 0, w, 42); b.drawText(s, 16, 4, w - 32, 34, 'left'); }
        }
        this.veDienThoai();
        for (var i = this._chu.length - 1; i >= 0; i--) { var c = this._chu[i]; if (--c._con < 15) c.opacity = c._con * 17; c.y -= 0.25; if (c._con <= 0) { this.removeChild(c); this._chu.splice(i, 1); } }
        if ($gameTemp._tiengDong) { $gameTemp._tiengDong.forEach(this.batChu, this); $gameTemp._tiengDong = null; }
        if ($gameTemp._anhMat && !this._mat) this.moMat();
        if (this._mat) this.capNhatMat();
    };
    Lop.prototype.batChu = function(o) {
        var s = new Sprite(new Bitmap(300, 60)); chu(s.bitmap, 34); s.bitmap.outlineWidth = 5; s.bitmap.outlineColor = '#000'; s.bitmap.drawText(o.t, 0, 0, 300, 60, 'center');
        s.anchor.x = s.anchor.y = 0.5; s.x = o.x / 100 * Graphics.boxWidth; s.y = o.y / 100 * Graphics.boxHeight; s._con = 54; this._chu.push(s); this.addChild(s);
    };
    Lop.prototype.veDienThoai = function() {
        var d = $gameSystem._dienThoai; this._dt.visible = !!d; if (!d) { this._dtKey = null; return; }
        var anh = d.ai ? ImageManager.loadFace(d.ai) : null, cham = d.cho ? Math.floor(Graphics.frameCount / 16) % 4 : 0;
        var k = JSON.stringify(d) + cham + (anh && anh.isReady()); if (k === this._dtKey) return; this._dtKey = k;
        var b = this._dt.bitmap, W = 460, H = 388; b.clear(); khung(b, 0, 0, W, H); b.fillRect(3, 62, W - 6, 3, '#fff');
        chu(b, 24);
        if (anh && anh.isReady()) { b.fillRect(16, 12, 44, 44, '#fff'); b.blt(anh, 0, 0, 144, 144, 18, 14, 40, 40); }
        b.drawText(d.ai ? (TEN[d.ai] || d.ai) : 'Tin nhắn', d.ai ? 72 : 20, 14, 240, 40, 'left');
        chu(b, 19, '#bdb6c9'); b.drawText(d.gio || '', W - 110, 14, 90, 40, 'right');
        var rows = d.tin.map(function(m) {
            chu(b, 22); var L = [], cur = ''; m.t.split(' ').forEach(function(w) { var t = cur ? cur + ' ' + w : w; if (cur && b.measureTextWidth(t) > 300) { L.push(cur); cur = w; } else cur = t; }); L.push(cur);
            return { k: m.k, L: L, w: Math.ceil(Math.max.apply(null, L.map(function(s) { return b.measureTextWidth(s); }))) + 28, h: L.length * 28 + 14 };
        });
        if (d.cho) rows.push({ k: 'HO', L: ['•••'.slice(0, cham) || ' '], w: 64, h: 42 });
        var y = H - 18;
        for (var i = rows.length - 1; i >= 0 && y > 80; i--) {
            var r = rows[i], x = r.k === 'HO' ? 18 : W - 18 - r.w; y -= r.h; if (y < 68) break;
            if (r.k === 'HO') { b.fillRect(x, y, r.w, r.h, '#fff'); chu(b, 22, '#000'); } else { b.fillRect(x, y, r.w, r.h, r.k === 'NHAP' ? '#77707f' : '#fff'); b.fillRect(x + 2, y + 2, r.w - 4, r.h - 4, '#000'); chu(b, 22); }
            r.L.forEach(function(s, j) { b.drawText(s, x + 14, y + 7 + j * 28, r.w - 20, 28, 'left'); }); y -= 10;
        }
    };
    var VT = [[24, 16], [74, 18], [48, 30], [18, 44], [80, 46], [40, 57], [70, 68], [22, 73]];
    Lop.prototype.moMat = function() {
        var self = this, m = this._mat = { con: VT.length, chon: 0, cho: 0 };
        m.nen = new ScreenSprite(); m.nen.setBlack(); m.nen.opacity = 200; this.addChild(m.nen);
        m.mat = VT.map(function(p, i) { var s = new Sprite(ImageManager.loadPicture('Mat_' + (i % 4 + 1))); s.anchor.x = s.anchor.y = 0.5; s.x = p[0] / 100 * 816; s.y = p[1] / 100 * 600; self.addChild(s); return s; });
        m.chu = new Sprite(new Bitmap(816, 50)); chu(m.chu.bitmap, 26); m.chu.bitmap.drawText('Mọi người đang nhìn. Chạm vào từng ánh mắt để lảng đi.', 0, 0, 816, 50, 'center'); m.chu.y = 560; this.addChild(m.chu);
        m.tay = new Sprite(ImageManager.loadSystem('BanTay')); m.tay.scale.x = m.tay.scale.y = 0.6; this.addChild(m.tay); m.loi = [];
    };
    Lop.prototype.capNhatMat = function() {
        var m = this._mat, self = this, dong = function(i) {
            var s = m.mat[i]; if (!s) return; m.mat[i] = null; m.con--; self.removeChild(s); se('LiecMat', 100 + i * 9);
            var b = new Bitmap(300, 46), q = new Sprite(b); chu(b, 24); var w = Math.ceil(b.measureTextWidth(DOI[i % DOI.length])) + 32; khung(b, 0, 0, w, 44); b.drawText(DOI[i % DOI.length], 16, 4, w, 36, 'left');
            q.x = Math.max(8, Math.min(808 - w, s.x - w / 2)); q.y = s.y - 22; q._con = 66; m.loi.push(q); self.addChild(q);
            for (var k = 0; k < 8 && !m.mat[m.chon]; k++) m.chon = (m.chon + 1) % 8;
        };
        m.loi = m.loi.filter(function(q) { if (--q._con > 0) return true; self.removeChild(q); return false; });
        if (!m.con) { m.tay.visible = false; if (++m.cho > 60) { [m.nen, m.chu, m.tay].concat(m.loi).forEach(function(s) { self.removeChild(s); }); this._mat = null; $gameTemp._anhMat = false; } return; }
        var d = Input.isRepeated('right') || Input.isRepeated('down') ? 1 : Input.isRepeated('left') || Input.isRepeated('up') ? 7 : 0;
        if (d) do { m.chon = (m.chon + d) % 8; } while (!m.mat[m.chon]);
        if (TouchInput.isTriggered()) for (var i = 0; i < 8; i++) { var s = m.mat[i]; if (s && Math.abs(TouchInput.x - s.x) < 60 && Math.abs(TouchInput.y - s.y) < 44) { dong(i); return; } }
        if (Input.isTriggered('ok')) { dong(m.chon); return; }
        var e = m.mat[m.chon]; if (e) { m.tay.x = e.x - 90; m.tay.y = e.y - 12; }
    };
    var _spriteset = Scene_Map.prototype.createSpriteset;
    Scene_Map.prototype.createSpriteset = function() { _spriteset.call(this); this._lopAstra = new Lop(); this.addChild(this._lopAstra); };
    Scene_Map.prototype.updateCallMenu = (function(f) { return function() { if (!$gameTemp._anhMat) f.call(this); }; })(Scene_Map.prototype.updateCallMenu);

    //--- Lệnh plugin ---------------------------------------------------------------------------
    var _cmd = Game_Interpreter.prototype.pluginCommand;
    Game_Interpreter.prototype.pluginCommand = function(command, args) {
        _cmd.call(this, command, args);
        var rest = args.join(' ');
        if (command === 'MucTieu') $gameSystem._mucTieu = rest;
        if (command === 'TiengDong') { var y = Number(args.pop()), x = Number(args.pop()); ($gameTemp._tiengDong = $gameTemp._tiengDong || []).push({ t: args.join(' '), x: x, y: y }); }
        if (command === 'AnhMat') { $gameTemp._anhMat = true; this.setWaitMode('anhMat'); }
        if (command === 'TuLuu') { $gameSystem.onBeforeSave(); DataManager.saveGame(1); }
        if (command === 'DiToi') { this._diToi = [Number(args[0]), Number(args[1]), 0]; this.setWaitMode('diToi'); }
        if (command === 'DienThoai') {
            var a = args[0], t = args.slice(1).join(' '), d = $gameSystem._dienThoai;
            if (a === 'MO') $gameSystem._dienThoai = { ai: args[1] || '', gio: args[2] || '', tin: [], cho: false };
            else if (a === 'DONG') $gameSystem._dienThoai = null;
            else if (d && a === 'DANGNHAP') d.cho = true;
            else if (d) { d.cho = false; d.tin.push({ k: a, t: t }); if (a !== 'NHAP') se('TinNhan', a === 'TOI' ? 100 : 80); }
        }
    };
    var _wait = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode === 'anhMat') { if ($gameTemp._anhMat) return true; this._waitMode = ''; return false; }
        if (this._waitMode === 'diToi') {
            var p = $gamePlayer, g = this._diToi;
            if (p.isMoving()) return true;
            var d = p.pos(g[0], g[1]) || g[2]++ > 60 ? 0 : p.findDirectionTo(g[0], g[1]);
            if (d) { p.moveStraight(d); return true; }
            this._waitMode = ''; return false;
        }
        return _wait.call(this);
    };
    // chạm vào chỗ xa vẫn tìm được đường đi vòng
    Game_Character.prototype.searchLimit = function() { return 48; };
    // hình luôn phóng vừa cửa sổ
    Graphics._defaultStretchMode = function() { return true; };
})();
