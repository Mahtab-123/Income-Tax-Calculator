# 💰 Income Tax Calculator

A simple and interactive **Income Tax Calculator** built using **HTML, CSS, and JavaScript**.  
Enter your income and instantly calculate your total tax based on slab rates.

---

## 🌐 Live Demo

https://income-tax-calculator-m.netlify.app/

---


## 🚀 Features

- 💸 Calculates tax based on income slabs  
- ⚡ Fast and lightweight  
- 📱 Responsive UI  
- 🧮 Real-time calculation on submit  
- 💡 Beginner-friendly code  

---

## 🛠️ Tech Stack

- HTML  
- CSS  
- JavaScript  

---

## 📂 Project Structure

```
Income-Tax-Calculator/
├── index.html
├── style.css
├── script.js
```

---

## ⚙️ How It Works

- User enters income  
- On form submit:
  - Income is read from input  
  - Tax is calculated using slab logic  
  - Result is displayed on screen  

```javascript
if (!amount || amount < 0) {
        alert("Enter valid income");
        return;
    }

    if (amount <= 1200000) {
        totalTax = 0;
    } 
    else if (amount <= 1600000) {
        totalTax = (amount - 1200000) * 0.15;
    } 
    else if (amount <= 2000000) {
        totalTax = (400000 * 0.15) + (amount - 1600000) * 0.20;
    } 
    else if (amount <= 2400000) {
        totalTax = (400000 * 0.15) + (400000 * 0.20) + (amount - 2000000) * 0.25;
    } 
    else {
        totalTax = (400000 * 0.15) + (400000 * 0.20) + (400000 * 0.25) + (amount - 2400000) * 0.30;
    }
```

---

## 🧑‍💻 Run Locally

```bash
git clone https://github.com/Mahtab-123/Income-Tax-Calculator.git
cd Income-Tax-Calculator
```

Open `index.html` in your browser

---

## 🚀 Deployment

Go to **Settings → Pages → Select main branch → Save**

Live URL:
```
https://github.com/Mahtab-123/Income-Tax-Calculator/
```

---

## ✨ Future Improvements

- 📊 Show tax breakdown (slab-wise)  
- 📈 Add graphical representation  
- 🧾 Add old vs new tax regime  
- 🌐 API-based tax calculation  

---

## 👨‍💻 Author

**Mahtab Alam**  

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!