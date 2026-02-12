const SUBJECT_MAP = {
    'LS_DL': { name: 'Lịch sử & Địa lí', 
               CKI: () => typeof questionBank_LS_DL !== 'undefined' ? questionBank_LS_DL : [], 
               CK2: () => typeof questionBank_LSDL !== 'undefined' ? questionBank_LSDL : [] },
    'KH': { name: 'Khoa học', 
            CKI: () => typeof questionBank_KH !== 'undefined' ? questionBank_KH : [], 
            CK2: () => typeof questionBank_KH !== 'undefined' ? questionBank_KH : [] },
    'CN': { name: 'Công nghệ', 
            CKI: () => typeof questionBank_CN !== 'undefined' ? questionBank_CN : [], 
            CK2: () => typeof questionBank_CN !== 'undefined' ? questionBank_CN : [] }
};

let app = { user: {}, sub: '', period: '', questions: [], currIdx: 0, answers: {}, isDone: false, timer: null };

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    window.scrollTo(0, 0);
}

// Xử lý Đăng nhập
document.getElementById('btn-login').onclick = () => {
    const n = document.getElementById('input-name').value.trim();
    const c = document.getElementById('input-class').value.trim();
    if(!n || !c) return alert("Em nhập đầy đủ Họ tên và Lớp nhé!");
    app.user = { name: n, class: c };
    showScreen('screen-menu');
};

function selectSub(s) { app.sub = s; showScreen('screen-periods'); }

function selectPeriod(p) {
    app.period = p;
    const grid = document.getElementById('grid-exams'); grid.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
        const btn = document.createElement('button');
        btn.className = 'card'; btn.style.background = "#9c27b0";
        btn.innerText = `ĐỀ SỐ ${i}`;
        btn.onclick = () => startQuiz(i);
        grid.appendChild(btn);
    }
    showScreen('screen-exams');
}

function startQuiz(num) {
    const bank = SUBJECT_MAP[app.sub][app.period]();
    if (!bank.length) return alert("Dữ liệu đang được cập nhật!");
    
    app.questions = [...bank].sort(() => 0.5 - Math.random()).slice(0, 10);
    app.answers = {}; app.currIdx = 0; app.isDone = false;
    
    // Cập nhật thông tin học sinh lên giao diện
    document.getElementById('info-name').innerText = app.user.name;
    document.getElementById('info-class').innerText = app.user.class;
    document.getElementById('info-period').innerText = (app.period === 'CKI' ? "Học kỳ I" : "Học kỳ II");
    document.getElementById('quiz-header-title').innerText = `${SUBJECT_MAP[app.sub].name} - ĐỀ ${num}`;
    
    document.getElementById('btn-submit').classList.remove('hidden');
    document.getElementById('result-stat').classList.add('hidden');
    
    renderContent(); startClock(); showScreen('screen-quiz');
}

function renderContent() {
    const q = app.questions[app.currIdx];
    document.getElementById('q-text').innerText = `Câu ${app.currIdx + 1}: ${q.text}`;
    const list = document.getElementById('options-list');
    const sub = document.getElementById('q-subtext');
    list.innerHTML = ''; sub.innerHTML = '';

    if (q.type === 'C1') {
        q.options.forEach(opt => {
            const b = document.createElement('button');
            b.className = 'option-btn';
            
            // Đánh dấu nút đang được chọn
            if (app.answers[app.currIdx] === opt) b.classList.add('selected');

            // Logic hiển thị đúng/sai sau khi nộp bài
            if(app.isDone) {
                if(opt === q.correctAnswer) { b.style.background = "#d4edda"; b.style.borderColor = "#28a745"; }
                else if(app.answers[app.currIdx] === opt) { b.style.background = "#f8d7da"; b.style.borderColor = "#dc3545"; }
            }
            
            b.innerText = opt;
            
            if(!app.isDone) {
                b.onclick = () => {
                    app.answers[app.currIdx] = opt;
                    renderContent(); // Vẽ lại ngay để thấy hiệu ứng chọn
                };
            }
            list.appendChild(b);
        });
    } else if (q.type === 'N') {
        const rights = [...new Set(q.pairs.map(p => p.right))].sort();
        q.pairs.forEach((p, pi) => {
            const row = document.createElement('div');
            row.style = "display:flex; align-items:center; gap:10px; margin-bottom:10px; background:#f9f9f9; padding:10px; border-radius:10px; border:1px solid #eee;";
            row.innerHTML = `<span style="width:50%; font-size:1.1rem; font-weight:700;">${p.left}</span>`;
            const s = document.createElement('select');
            s.style = "flex:1; padding:8px; border-radius:8px; font-weight:700;";
            if(app.isDone) s.disabled = true;
            s.add(new Option("...", ""));
            rights.forEach(r => {
                const o = new Option(r, r);
                if(app.answers[`${app.currIdx}_${pi}`] === r) o.selected = true;
                s.add(o);
            });
            s.onchange = (e) => { app.answers[`${app.currIdx}_${pi}`] = e.target.value; updateDots(); };
            if(app.isDone) {
                if(app.answers[`${app.currIdx}_${pi}`] === p.right) s.style.background = "#c8e6c9";
                else { s.style.background = "#ffcdd2"; row.innerHTML += `<b style="color:green; font-size:0.9rem;">(${p.right})</b>`; }
            }
            row.appendChild(s); sub.appendChild(row);
        });
    }
    updateDots();
}

function updateDots() {
    const grid = document.getElementById('number-grid'); grid.innerHTML = '';
    app.questions.forEach((q, i) => {
        const d = document.createElement('div');
        let filled = q.type === 'C1' ? !!app.answers[i] : q.pairs.every((_, pi) => !!app.answers[`${i}_${pi}`]);
        let corr = false;
        if(app.isDone) {
            if(q.type === 'C1') corr = app.answers[i] === q.correctAnswer;
            else corr = q.pairs.every((p, pi) => app.answers[`${i}_${pi}`] === p.right);
        }
        d.className = `q-dot ${app.currIdx === i ? 'active' : ''} ${filled ? 'filled' : ''}`;
        if(app.isDone) d.classList.add(corr ? 'res-correct' : 'res-wrong');
        d.innerText = i + 1;
        d.onclick = () => { app.currIdx = i; renderContent(); };
        grid.appendChild(d);
    });
}

function changeQ(step) {
    let next = app.currIdx + step;
    if(next >= 0 && next < 10) { app.currIdx = next; renderContent(); }
}

function submitExam() {
    if(!confirm("Em muốn nộp bài chứ?")) return;
    app.isDone = true; clearInterval(app.timer);
    let score = 0;
    app.questions.forEach((q, i) => {
        if(q.type === 'C1') { if(app.answers[i] === q.correctAnswer) score++; }
        else { if(q.pairs.every((p, pi) => app.answers[`${i}_${pi}`] === p.right)) score++; }
    });

    const logs = JSON.parse(localStorage.getItem('L5_FINAL_LOGS') || '[]');
    logs.push({ n: app.user.name, c: app.user.class, s: SUBJECT_MAP[app.sub].name, sc: score });
    localStorage.setItem('L5_FINAL_LOGS', JSON.stringify(logs));

    document.getElementById('btn-submit').classList.add('hidden');
    document.getElementById('result-stat').classList.remove('hidden');
    document.getElementById('stat-score').innerText = `${score}/10 câu đúng`;
    document.getElementById('stat-badge').innerText = score >= 8 ? "ĐẠT ✅" : "CHƯA ĐẠT ❌";
    renderContent();
}

function startClock() {
    let t = 40 * 60;
    if(app.timer) clearInterval(app.timer);
    app.timer = setInterval(() => {
        t--;
        let m = Math.floor(t/60), s = t%60;
        document.getElementById('timer').innerText = `${m}:${s < 10 ? '0'+s : s}`;
        if(t <= 0) submitExam();
    }, 1000);
}

function handleBackToMenu() {
    if(!app.isDone && !confirm("Bài đang làm sẽ bị hủy. Quay lại nhé?")) return;
    clearInterval(app.timer);
    showScreen('screen-menu');
}

function openReport() {
    const logs = JSON.parse(localStorage.getItem('L5_FINAL_LOGS') || '[]');
    document.getElementById('report-body').innerHTML = logs.reverse().map(l => `
        <tr><td>${l.n}</td><td>${l.c}</td><td>${l.s}</td><td style=\"color:red; font-weight:bold\">${l.sc}/10</td></tr>
    `).join('') || '<tr><td colspan=\"4\">Chưa có dữ liệu</td></tr>';
    document.getElementById('modal-report').style.display = 'flex';
}

function handleDelete() {
    if(document.getElementById('admin-key').value === '1000') {
        localStorage.removeItem('L5_FINAL_LOGS');
        document.getElementById('admin-key').value = '';
        openReport();
    } else alert("Sai mật khẩu!");
}