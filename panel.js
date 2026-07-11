let currentView = 'main';

// Main Menu
function showMainScreen() {
    currentView = 'main';
    document.body.innerHTML = `
        <div class="card">
            <div class="header">Gemini Ai Integration</div>
            <p>Select a solver:</p>
            
            <button id="GeminiBtn" style="margin-bottom: 8px;">Open Gemini Ai</button>
        </div>
    `;

    document.getElementById('GeminiBtn').addEventListener('click', showGemini);
}

// Reader Solver
function showGemini() {
    currentView = 'gemini';
    document.body.innerHTML = `
        <div class="card">
            <div class="header">Gemini Ai Integration</div>
            <p>made with love by voidzcode <3</p>
            
            <button id="geminiSideBtn" style="margin-bottom: 8px;">Open Gemini in Side Panel</button>
            
            <button id="geminiTabBtn" style="margin-bottom: 8px;">Open Gemini in New Tab</button>
            
			<button id="notepadBtn" style="background: #34a853;">Notepad</button>
			
            <button id="backMainBtn" style="margin-top: 16px; background: #666;">Back to Main Menu</button>
        </div>
    `;

    document.getElementById('geminiSideBtn').addEventListener('click', showGeminiInPanel);
    document.getElementById('geminiTabBtn').addEventListener('click', openGeminiInTab);
    document.getElementById('backMainBtn').addEventListener('click', showMainScreen);
    document.getElementById('notepadBtn').addEventListener('click', showNotepad);
}

// Gemini embed (shared)
function showGeminiInPanel() {
    const previousView = currentView;
    currentView = 'geminiEmbed';
    document.body.innerHTML = `
        <div style="width:100%; height:100%; display:flex; flex-direction:column;">
            <div style="padding:10px 12px; background:#1a73e8; color:white; font-weight:bold; display:flex; align-items:center; justify-content:space-between;">
                <span>Gemini AI</span>
                <button id="backBtnGemini" style="padding:6px 12px; font-size:13px; background:white; color:#1a73e8; border:none; border-radius:4px; cursor:pointer;">Back</button>
            </div>
            <iframe src="https://gemini.google.com/app" style="flex:1; border:none; width:100%;" allow="clipboard-write; microphone; camera; geolocation; clipboard-read"></iframe>
        </div>
    `;
    document.getElementById('backBtnGemini').addEventListener('click', () => {
        // Return to whichever screen we came from, instead of always jumping to main
        if (previousView === 'gemini') {
            showGemini();
        } else {
            showMainScreen();
        }
    });
}

// Tab functions
function openGeminiInTab() {
    chrome.runtime.sendMessage({ action: "open_gemini_tab", url: "https://gemini.google.com/app" });
}

function openAICommandsInTab() {
    chrome.runtime.sendMessage({ action: "open_ai_commands_tab", url: "https://sites.google.com/view/educationsmart/Q1W2/ai-commands" });
}

// Notepad
function showNotepad() {
    const previousView = currentView;
    currentView = 'notepad';
    document.body.innerHTML = `
        <div style="width:100%; height:100%; display:flex; flex-direction:column; background:#f8f9fa;">
            <div style="padding:10px 12px; background:#34a853; color:white; font-weight:bold; display:flex; align-items:center; justify-content:space-between;">
                <span>Bookwork Notepad</span>
                <button id="backBtnNotepad" style="padding:6px 12px; font-size:13px; background:white; color:#34a853; border:none; border-radius:4px; cursor:pointer;">Back</button>
            </div>
            <textarea id="notepadArea" style="flex:1; padding:12px; border:none; font-family: monospace; font-size: 14px; resize:none; width:100%; box-sizing:border-box;" placeholder="Enter your bookwork notes here..."></textarea>
        </div>
    `;

    const textarea = document.getElementById('notepadArea');
    
    chrome.storage.local.get('bookworkNotes', (data) => {
        textarea.value = data.bookworkNotes || '';
    });

    textarea.addEventListener('input', () => {
        chrome.storage.local.set({ bookworkNotes: textarea.value });
    });

    document.getElementById('backBtnNotepad').addEventListener('click', () => {
        // Was: showMathsSolver() — that function doesn't exist and threw an error.
        // Notepad is only reachable from the Gemini screen, so return there.
        showGemini();
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showMainScreen();
});
