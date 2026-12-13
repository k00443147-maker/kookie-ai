
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #100b20;
  color: #ffffff;
  min-height: 100vh;
}

.navbar, header {
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #1b1230;
  border-bottom: 1px solid #392456;
}

header h2 {
  color: #d7a5ff;
}

header p, .tag {
  color: #c5a0ed;
  font-size: 11px;
  letter-spacing: 2px;
}

.container, main {
  width: 92%;
  max-width: 650px;
  margin: 35px auto;
}

.hero {
  text-align: center;
  margin-bottom: 30px;
}

h1 {
  font-size: 30px;
  color: #e6c8ff;
  margin-bottom: 12px;
}

p {
  color: #c4b7d5;
  line-height: 1.6;
}

.generator, main section {
  background: #211735;
  border: 1px solid #493365;
  border-radius: 18px;
  padding: 22px;
  margin-bottom: 25px;
}

h2 {
  margin-bottom: 18px;
}

.tabs {
  display: flex;
  gap: 10px;
  margin: 20px 0;
}

button {
  border: none;
  cursor: pointer;
  border-radius: 10px;
  padding: 13px;
  font-weight: bold;
  color: white;
  background: #493365;
}

.tab {
  flex: 1;
}

.tab.active {
  background: #914de0;
}

label {
  display: block;
  margin: 18px 0 8px;
  color: #e3c9ff;
  font-weight: bold;
}

textarea, select, input {
  width: 100%;
  padding: 13px;
  border-radius: 10px;
  border: 1px solid #634985;
  background: #140e22;
  color: white;
  font-size: 15px;
}

textarea {
  height: 120px;
  resize: vertical;
}

.generate {
  width: 100%;
  margin-top: 25px;
  padding: 16px;
  background: linear-gradient(100deg, #8742db, #c052d9);
  font-size: 16px;
  box-shadow: 0 5px 20px #873bba55;
}

button:active {
  transform: scale(0.98);
}

.preview {
  text-align: center;
}

#videoArea {
  background: #140e22;
  border: 1px dashed #8054a8;
  border-radius: 15px;
  padding: 45px 15px;
  color: #c5a9e0;
  margin: 15px 0;
  min-height: 130px;
}

#imagePreview {
  display: block;
  max-width: 100%;
  max-height: 250px;
  margin: 15px auto;
  border-radius: 12px;
}

.hidden, [hidden] {
  display: none !important;
}

#downloadBtn {
  display: inline-block;
  padding: 12px 20px;
  background: #7541b4;
  color: white;
  text-decoration: none;
  border-radius: 10px;
}

#status {
  text-align: center;
  margin-top: 15px;
}

footer {
  text-align: center;
  padding: 25px;
  color: #a991c4;
}

@media(max-width: 480px) {
  h1 {
    font-size: 25px;
  }

  .generator, main section {
    padding: 17px;
  }
}

