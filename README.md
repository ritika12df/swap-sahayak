# Swap Sahayak 🤖

Hindi me poochho, live jawab milega.

Swap Sahayak ek chhota Hindi chat agent hai jo coin badalne ke aam sawaalon ke jawab deta hai — live rate, minimum amount, address ki jaanch, seed words ki suraksha, aur rate pakka hota hai ya estimate.

**Live:** https://swap-sahayak.onrender.com/

## Ye kya karta hai

- **Live rate** — paanch jodiyon ka taaza rate (BTC, ETH, USDT, SOL, LTC → XMR)
- **Minimum jaankari** — har coin ka minimum samjhata hai
- **Address jaanch** — lamba address chipkao, format check karke batata hai
- **Seed words suraksha** — seed words kisi ko kyun nahi dene chahiye
- **Rate ki sachhai** — rate estimate hota hai, pakka nahi

## Kaise banaya

Ye agent GhostSwap API se bana hai. Server API se live quote laata hai aur page par dikhata hai. API ki chaabiyan server par surakshit rehti hain, page par kabhi nahi aati.

GhostSwap se bina account coin badlo, coin seedha tumhare wallet me.

## Chalana kaise hai

npm install
node server.js

Server ke liye do environment variables chahiye:

- `GHOSTSWAP_PUBLIC_KEY`
- `GHOSTSWAP_SECRET`

## Dhyaan do

- Rate estimate hota hai, deposit confirm hone tak badal sakta hai
- Nayi jagah chhoti amount se test pehle karo, lekin minimum se upar
- Address chipkane ke baad pehle chaar aur aakhri chaar akshar milao
- Seed words kisi ko mat do — na mujhe, na kisi support ko

---

Banaya Ritika Srivastava ne. Chaabi meri, coin mera. 🗝️
