/* =====================================================================
   data.js  —  West Africa – Festive Season Tournament · Rising Stars League
   LAUNCH STATE: no standings yet. The page shows "The leaderboard isn't
   live yet" until the first daily update (16 Dec 2026).
   Replace this file each day with the data.js that admin.html gives you.
   It holds KPI POINTS only (never raw dollar amounts or client data).
   ===================================================================== */
window.LEADERBOARD = {
 "demo": false,
 "lastUpdated": null,
 "config": {
  "title": "West Africa – Festive Season Tournament",
  "edition": "Weltrade IB Tournament · 2026/27",
  "organiser": "Weltrade",
  "countries": [
   "Nigeria",
   "Ghana"
  ],
  "startDate": "2026-12-15T00:00:00+01:00",
  "endDate": "2027-01-15T23:59:59+01:00",
  "updateTime": "12:00 WAT",
  "pageSize": 50,
  "weights": {
   "nd": 45,
   "ftd": 25,
   "ac": 15,
   "sp": 15
  },
  "league": {
   "id": "rising",
   "name": "Rising Stars League",
   "short": "Rising Stars",
   "letter": "B",
   "theme": "red",
   "icon": "star",
   "tagline": "For emerging, returning and new IB partners",
   "prizes": [
    800,
    500,
    400
   ],
   "minimum": {
    "text": "At least 3 qualified FTDs and $250 net deposits",
    "required": {
     "ftd": 3,
     "nd": 250
    },
    "anyOf": {},
    "anyOfCount": 0
   },
   "intro": "The festive-season competition for growing, returning and new IB partners in Nigeria and Ghana. Compete against partners your own size for $1,700 in cash prizes.",
   "example": "the best Net Deposits in the league is $1,000 and yours is $600. You score 600 ÷ 1,000 × 45 = 27 points for Net Deposits. The IB with the best result gets the full 45."
  },
  "about": [
   "The West Africa – Festive Season Tournament is Weltrade's competition for Introducing Brokers in Nigeria and Ghana, running from 15 Dec 2026 to 15 Jan 2027.",
   "The Rising Stars League is for emerging, returning and new IB partners: growing IBs, IBs coming back after a quiet period, and IBs who joined Weltrade from 1 Dec 2026.",
   "You compete only against other IBs in the Rising Stars League, so smaller and newer partners have a real chance to win. Cash prizes of $800, $500 and $400 go to the three highest-ranked IBs who reach the prize minimum: at least 3 qualified FTDs and $250 net deposits.",
   "Partners on sponsorship deals or exclusive contracts are not eligible."
  ],
  "rules": [
   "Open to active Weltrade Introducing Brokers (IBs) registered and operating in Nigeria and Ghana. Partners on sponsorship deals or exclusive contracts are not eligible. No registration is needed.",
   "The Rising Stars League is open to eligible emerging and inactive IBs placed in it at launch, and to IBs registered from 1 Dec 2026 onwards. Your league does not change during the competition.",
   "Only results achieved between 15 Dec 2026 and 15 Jan 2027 (WAT) count.",
   "Net Deposits: client deposits minus client withdrawals in the window. Negative net deposits score 0 points. Deposits must stay in the trading account for at least 7 days.",
   "First-Time Deposits (FTDs): a client's first-ever deposit, made inside the window. It counts only if it is at least $50 (or local-currency equivalent), the client is KYC verified, has at least one closed trade, and uses a unique device and payment method.",
   "Active Clients: unique referred clients who open and close at least one trade in the window that meets the minimum volume for its instrument. On Raw and Pro accounts: FX pairs 1 lot, XAUUSD 1 lot, XAGUSD 0.1 lot, XTIUSD and XBRUSD 1 lot, all stock indices 10 lots, BTCUSD 0.5 lot, all synthetic indices 10 lots. On Cent accounts the minimums are 100 times higher. Trades held for less than 2 minutes do not count. Other instruments do not count.",
   "SpreadPay: spread-based IB commission earned from client trading in the window. Trades held for less than 2 minutes are excluded.",
   "Each client counts once, towards their direct referring IB only.",
   "Client withdrawals are processed as normal throughout the competition. Any IB found discouraging or delaying client withdrawals will be disqualified.",
   "Self-referral, self-trading and multi-accounting (shared device, IP address or payment method) lead to disqualification.",
   "Exact ties are decided by: (1) higher SpreadPay, (2) more qualified FTDs, (3) higher Net Deposits.",
   "Minimum to win a prize: at least 3 qualified FTDs and at least $250 net deposits, over the competition window.",
   "Prizes go, in ranking order, to the highest-ranked IBs who meet the minimum. An IB who does not meet it cannot win a prize, whatever their rank, and the prize passes to the next qualified IB. If no remaining IB qualifies, that prize is not paid.",
   "The leaderboard is updated daily at 12:00 WAT. All standings are provisional until results are validated on 23 Jan 2027.",
   "Every winner is reviewed by Compliance before any prize is paid. Weltrade's decision on final results is final."
  ],
  "keyDates": [
   {
    "date": "2026-12-15",
    "label": "Competition opens",
    "detail": "Results start counting from 00:00 WAT."
   },
   {
    "date": "2026-12-16",
    "label": "First leaderboard update",
    "detail": "Then updated every day at 12:00 WAT."
   },
   {
    "date": "2027-01-15",
    "label": "Competition closes",
    "detail": "Last day for deposits, FTDs and trades to count."
   },
   {
    "date": "2027-01-23",
    "label": "Results validated & winners announced",
    "detail": "After the 7-day holding check and the compliance review."
   },
   {
    "date": "2027-01-27",
    "label": "Prizes paid",
    "detail": "Cash prizes sent to the winning IBs."
   }
  ]
 },
 "standings": []
};
