function showHoroscope(sign) {

    const horoscopes = {
        Aries: "Today is a great day to start something new. Confidence is your power.",
        Taurus: "Patience will reward you. Focus on stability and finances.",
        Gemini: "Communication opens new doors today. Speak your truth.",
        Cancer: "Emotional balance is key. Spend time with loved ones.",
        Leo: "You will shine today. Leadership opportunities are coming.",
        Virgo: "Details matter. Stay organized and productive.",
        Libra: "Harmony and peace guide you today. Avoid conflicts.",
        Scorpio: "Trust your instincts. Transformation is near.",
        Sagittarius: "Adventure awaits. Be open to new experiences.",
        Capricorn: "Hard work pays off. Career growth is visible.",
        Aquarius: "Innovation and ideas flow easily today.",
        Pisces: "Creativity and intuition guide your decisions."
    };

    document.getElementById("sign-name").innerText = sign;
    document.getElementById("horoscope-text").innerText = horoscopes[sign];
}
