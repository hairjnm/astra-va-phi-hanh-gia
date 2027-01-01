//=============================================================================
// AstraMini.js
//=============================================================================
/*:
 * @plugindesc Nhắn tin, xem đồ vật và các trò chơi nhỏ của "Astra và phi hành gia". Đặt dưới plugin Astra.
 *
 * @help
 * Dùng trong lệnh Plugin Command. Sự kiện sẽ chờ tới khi đoạn đó xong.
 *
 *   Mini chat1          nhắn cho người thứ nhất (biến "Người nhận tin 2 giờ sáng")
 *   Mini chat2          chọn và nhắn cho người thứ hai
 *   Mini bagio          tin nhắn lúc 3 giờ của Jarvis
 *   Mini moi            Harris rủ cả nhóm đi xem diễn
 *   Mini qua 1          xem món đồ thứ nhất (1) hoặc thứ hai (2)
 *   Mini thu            xem phong bì          Mini giaybac   xem tờ giấy bạc
 *   Mini domu           mặc đồ phi hành gia
 *   Mini bay            bay, chạy và hố đen
 *   Mini sotay          liếc thấy sổ vẽ của Jarvis
 *   Mini mayTakeru      liếc thấy điện thoại của Takeru
 *   Mini cat / lay      cất / lấy phong bì trong ngăn kéo
 *   Mini len / ten / son / ve     bốn việc trong hội trường
 *   Mini solo           cả buổi diễn
 *   Mini bang           băng tay cho Harris
 *   Mini dochoi         giấc mơ hành tinh đồ chơi
 *
 * Lời thoại nằm trong các đoạn này không sửa được trong RPG Maker.
 * Plugin này được tạo tự động từ bản web.
 */
(function() {
    'use strict';
    var TRANG = /*HTML*/"";
    var TEN = ['', 'harris', 'takeru', 'jarvis', 'molly'], BAI = ['Bảy ngày', 'Mèo trên tủ sắt', 'Harris vĩ đại'];
    var V = { har: 1, tak: 2, jar: 3, mol: 4, song: 5, nhan: 8, nhan2: 10, canh: 14 };
    var khung = null;
    var dat = function() {
        if (!khung || !Graphics._canvas) return;
        var r = Graphics._canvas.getBoundingClientRect(), s = r.width / Graphics.width;
        khung.style.left = r.left + 'px'; khung.style.top = r.top + 'px'; khung.style.transform = 'scale(' + s + ')';
    };
    var mo = function() {
        if (khung) return;
        khung = document.createElement('iframe');
        khung.setAttribute('allow', 'autoplay');
        khung.style.cssText = 'position:fixed;border:0;z-index:50;width:' + Graphics.width + 'px;height:' + Graphics.height + 'px;transform-origin:0 0;visibility:hidden;background:transparent;pointer-events:none';
        document.body.appendChild(khung);
        var d = khung.contentWindow.document; d.open(); d.write(TRANG); d.close();
        window.addEventListener('resize', dat);
    };
    var _start = Scene_Map.prototype.start;
    Scene_Map.prototype.start = function() { _start.call(this); mo(); };
    var so = function(k) { return $gameVariables.value(V[k]); };
    var chay = function(ten, arg) {
        mo();
        var w = khung.contentWindow;
        if (!w.__ready) { setTimeout(function() { chay(ten, arg); }, 50); return; }
        var f = { har: so('har'), tak: so('tak'), jar: so('jar'), mol: so('mol'), song: BAI[so('song')] || BAI[0], told: [TEN[so('nhan')] || 'harris'] }, cu = { har: f.har, tak: f.tak, jar: f.jar, mol: f.mol };
        if (so('nhan2')) f.told.push(TEN[so('nhan2')]);
        dat(); khung.style.visibility = 'visible'; khung.style.pointerEvents = 'auto'; w.focus();
        w.__mini(ten, ten === 'qua' ? f.told[Number(arg || 1) - 1] : arg, f, ConfigManager.seVolume === 0).then(function(f) {
            for (var k in cu) if (f[k] !== cu[k]) $gameVariables.setValue(V[k], f[k]);
            if (f.canh !== undefined) $gameVariables.setValue(V.canh, f.canh);
            if (ten === 'chat2') $gameVariables.setValue(V.nhan2, TEN.indexOf(f.told[1]));
            khung.style.visibility = 'hidden'; khung.style.pointerEvents = 'none'; window.focus(); Input.clear(); TouchInput.clear();
            $gameTemp._mini = false;
        });
    };
    var _cmd = Game_Interpreter.prototype.pluginCommand;
    Game_Interpreter.prototype.pluginCommand = function(command, args) {
        _cmd.call(this, command, args);
        if (command === 'Mini') { $gameTemp._mini = true; this.setWaitMode('mini'); chay(args[0], args[1]); }
    };
    var _wait = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode === 'mini') { if ($gameTemp._mini) return true; this._waitMode = ''; return false; }
        return _wait.call(this);
    };
    var _menu = Scene_Map.prototype.updateCallMenu;
    Scene_Map.prototype.updateCallMenu = function() { if (!$gameTemp._mini) _menu.call(this); };
    window.AstraMini = { khung: function() { return khung; } };
})();
