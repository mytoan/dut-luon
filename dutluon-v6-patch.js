/* === PATCH DÀNH CHO index-v6.html ===
Đã tách sẵn bộ SVG3D Clay (15 nhóm + store), hàm isValidImgUrl(), và logic logo header/hero.
Bạn chỉ cần chèn đoạn này vào index.html của mình để hoàn tất v6:

1) Thay <header> logo:
   <div id="brandTap" class="cursor-pointer select-none" title="Chạm 5 lần để cập nhật dữ liệu">
     <img src="img/logongang.png" alt="Dứt Luôn" class="h-10 max-w-[190px] object-contain" onerror="this.style.display='none';this.nextElementSibling.classList.remove('hidden')">
     <div class="hidden text-[24px] font-extrabold leading-none tracking-tight text-brick">Dứt Luôn</div>
     <div id="brandSub" class="mt-1 text-[12px] font-medium text-[#8B7466]">Hôm nay ăn gì?</div>
   </div>

2) Trong init(), thay #heroArt bằng logo tròn:
   $('#heroArt').innerHTML = `
     <div class="flex h-full w-full items-center justify-end pr-4">
       <img src="img/logo.png" alt="Dứt Luôn" class="h-32 w-32 rounded-full object-contain drop-shadow-xl" onerror="this.outerHTML='<span class=\'emo text-[68px]\'>🍜</span>'">
     </div>`;

3) Thêm hàm lọc link ảnh lỗi (trong buildVenue):
   const isValidImgUrl = u => {
     if (!u || typeof u !== 'string') return false;
     const s = u.trim();
     return /^https?:\/\//i.test(s) && !/^https?:\/\/(?:www\.)?googleusercontent\.com\/?$/i.test(s);
   };
   // Khi gán img:
   img: isValidImgUrl(x.imageUrl) ? x.imageUrl.trim() : '',

4) Dán object SVG3D dưới đây trước hàm ic() và cập nhật ic() & dishIc():
*/
const SVG3D = {
  n_sang: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="c_bm_crust" x1="10" y1="18" x2="54" y2="48" gradientUnits="userSpaceOnUse">
        <stop stop-color="#F6B97A"/><stop offset="0.55" stop-color="#DE8A42"/><stop offset="1" stop-color="#B86227"/>
      </linearGradient>
      <linearGradient id="c_bm_meat" x1="18" y1="24" x2="46" y2="38" gradientUnits="userSpaceOnUse">
        <stop stop-color="#F28C7D"/><stop offset="1" stop-color="#C84B31"/>
      </linearGradient>
    </defs>
    <g transform="rotate(-12 32 34)">
      <rect x="7" y="21" width="50" height="24" rx="12" fill="url(#c_bm_crust)" stroke="#5C3A21" stroke-width="2.6"/>
      <path d="M13 30c6-4 32-4 38 0" stroke="#5C3A21" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M16 30c4-4 10-5 16-3 6-2 12-1 16 3" fill="url(#c_bm_meat)"/>
      <path d="M18 32c3-2 6 0 9-1s5 1 8 0 6-1 9 1" stroke="#4D9B6A" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="22" cy="24" rx="6" ry="2.2" fill="#FFF3DF" opacity="0.7"/>
      <path d="M23 39l4-3M33 39l4-3M43 38l3-2" stroke="#9B4D1D" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
    </g>
  </svg>`,
  n_nuoc: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="c_nuoc_bowl" x1="10" y1="30" x2="54" y2="54" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E76A4D"/><stop offset="1" stop-color="#B03A21"/>
      </linearGradient>
      <linearGradient id="c_nuoc_broth" x1="14" y1="24" x2="50" y2="34" gradientUnits="userSpaceOnUse">
        <stop stop-color="#FFE6A8"/><stop offset="1" stop-color="#F2B35B"/>
      </linearGradient>
    </defs>
    <path d="M22 14c-2-3 2-5 0-8M32 13c-2-3 2-5 0-8M42 14c-2-3 2-5 0-8" stroke="#D9C4B4" stroke-width="2.4" stroke-linecap="round"/>
    <ellipse cx="32" cy="30" rx="22" ry="7.5" fill="#FFFCF8" stroke="#5C3A21" stroke-width="2.6"/>
    <ellipse cx="32" cy="30.5" rx="18" ry="5.2" fill="url(#c_nuoc_broth)"/>
    <path d="M18 30c3-3 8-3 11 0s8 3 11 0 5-2 6 0" stroke="#FFF9E8" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="25" cy="29.5" r="2.2" fill="#4D9B6A"/>
    <circle cx="38" cy="28.8" r="2.4" fill="#D9534F"/>
    <path d="M10 30c0 14 9 23 22 23s22-9 22-23" fill="url(#c_nuoc_bowl)" stroke="#5C3A21" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M22 52h20" stroke="#5C3A21" stroke-width="3" stroke-linecap="round"/>
    <path d="M16 37c2 6 7 10 12 11" stroke="#F8A895" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>
    <path d="M36 27l18-11M38 30l18-8" stroke="#6E4427" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`,
  n_com: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="c_com_plate" x1="8" y1="30" x2="56" y2="52" gradientUnits="userSpaceOnUse">
        <stop stop-color="#FFFFFF"/><stop offset="1" stop-color="#E7D8C9"/>
      </linearGradient>
      <linearGradient id="c_com_curry" x1="16" y1="22" x2="48" y2="44" gradientUnits="userSpaceOnUse">
        <stop stop-color="#F29B4B"/><stop offset="1" stop-color="#C85D26"/>
      </linearGradient>
    </defs>
    <ellipse cx="32" cy="39" rx="25" ry="13" fill="url(#c_com_plate)" stroke="#5C3A21" stroke-width="2.6"/>
    <path d="M16 36c0-9 8-16 17-16 6 0 11 3 13 8 3 2 5 6 4 10-4 7-13 10-22 9-8-1-12-5-12-11Z" fill="url(#c_com_curry)" stroke="#5C3A21" stroke-width="2.2"/>
    <path d="M14 35c0-10 8-17 17-17 5 0 10 3 12 8-4 8-12 13-21 13-5 0-8-2-8-4Z" fill="#FFFDF9" stroke="#5C3A21" stroke-width="2.2"/>
    <ellipse cx="26" cy="24" rx="5" ry="2.2" fill="#FFFFFF" opacity="0.9"/>
    <circle cx="38" cy="36" r="4" fill="#F6C86E" stroke="#5C3A21" stroke-width="1.8"/>
    <circle cx="44" cy="32" r="2.8" fill="#4D9B6A" stroke="#5C3A21" stroke-width="1.4"/>
  </svg>`,
  n_chay: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="c_chay_bowl" x1="12" y1="32" x2="52" y2="54" gradientUnits="userSpaceOnUse">
        <stop stop-color="#6BBF8E"/><stop offset="1" stop-color="#2D6A4F"/>
      </linearGradient>
    </defs>
    <circle cx="24" cy="26" r="9" fill="#7AD17B" stroke="#5C3A21" stroke-width="2.2"/>
    <circle cx="39" cy="25" r="8" fill="#52B788" stroke="#5C3A21" stroke-width="2.2"/>
    <circle cx="32" cy="29" r="5" fill="#FF7B6B" stroke="#5C3A21" stroke-width="2"/>
    <circle cx="21" cy="31" r="3.5" fill="#FFD166" stroke="#5C3A21" stroke-width="1.8"/>
    <path d="M10 32c0 13 9 21 22 21s22-8 22-21H10Z" fill="url(#c_chay_bowl)" stroke="#5C3A21" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M16 38c3 6 8 9 13 10" stroke="#B7E4C7" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>
  </svg>`,
  n_anvat: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="c_av_1" x1="16" y1="12" x2="48" y2="44" gradientUnits="userSpaceOnUse">
        <stop stop-color="#FFD166"/><stop offset="1" stop-color="#E08E2B"/>
      </linearGradient>
    </defs>
    <path d="M16 52l30-38" stroke="#6E4427" stroke-width="3" stroke-linecap="round"/>
    <circle cx="38" cy="23" r="8.5" fill="url(#c_av_1)" stroke="#5C3A21" stroke-width="2.4"/>
    <circle cx="30" cy="33" r="8.5" fill="#F28482" stroke="#5C3A21" stroke-width="2.4"/>
    <circle cx="22" cy="43" r="8" fill="#F6BD60" stroke="#5C3A21" stroke-width="2.4"/>
    <ellipse cx="35.5" cy="20" rx="2.8" ry="1.6" fill="#FFF7DF" opacity="0.8"/>
    <ellipse cx="27.5" cy="30" rx="2.8" ry="1.6" fill="#FFE3E1" opacity="0.75"/>
    <ellipse cx="19.5" cy="40" rx="2.6" ry="1.5" fill="#FFF7DF" opacity="0.8"/>
  </svg>`,
  n_lau: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="c_lau_pot" x1="10" y1="26" x2="54" y2="52" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E06448"/><stop offset="1" stop-color="#A8361E"/>
      </linearGradient>
    </defs>
    <path d="M24 14c-2-3 2-5 0-8M34 13c-2-3 2-5 0-8M44 14c-2-3 2-5 0-8" stroke="#E0CFC1" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="6" y="30" width="8" height="6" rx="3" fill="#B84329" stroke="#5C3A21" stroke-width="2.2"/>
    <rect x="50" y="30" width="8" height="6" rx="3" fill="#B84329" stroke="#5C3A21" stroke-width="2.2"/>
    <path d="M12 29h40v9c0 8-8 14-20 14s-20-6-20-14v-9Z" fill="url(#c_lau_pot)" stroke="#5C3A21" stroke-width="2.6"/>
    <ellipse cx="32" cy="29" rx="20" ry="6.5" fill="#F26B4E" stroke="#5C3A21" stroke-width="2.4"/>
    <ellipse cx="32" cy="29.5" rx="15" ry="4" fill="#FFBE6B"/>
    <circle cx="26" cy="29" r="2.2" fill="#4D9B6A"/>
    <circle cx="37" cy="29.5" r="2.4" fill="#C84B31"/>
    <path d="M18 37c2 5 6 8 11 9" stroke="#F8A895" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>
  </svg>`,
  n_nhom: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="c_beer" x1="18" y1="22" x2="44" y2="52" gradientUnits="userSpaceOnUse">
        <stop stop-color="#FFE066"/><stop offset="1" stop-color="#E59824"/>
      </linearGradient>
    </defs>
    <path d="M44 26h5a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5h-5" stroke="#5C3A21" stroke-width="3" fill="none"/>
    <rect x="15" y="21" width="29" height="31" rx="7" fill="url(#c_beer)" stroke="#5C3A21" stroke-width="2.6"/>
    <path d="M13 21c0-5 5-9 10-8 2-4 8-5 12-2 5-1 10 3 10 9 0 3-2 5-5 5H17c-2.5 0-4-1.5-4-4Z" fill="#FFFDF9" stroke="#5C3A21" stroke-width="2.4"/>
    <path d="M23 30v14M30 30v14M37 30v14" stroke="#FFF3C4" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>
  </svg>`,
  n_khuya: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="c_shell" x1="12" y1="16" x2="52" y2="50" gradientUnits="userSpaceOnUse">
        <stop stop-color="#F7C59F"/><stop offset="0.6" stop-color="#E59A6E"/><stop offset="1" stop-color="#B86B43"/>
      </linearGradient>
    </defs>
    <path d="M32 13c13 0 22 10 21 22-1 8-8 14-14 16H25c-6-2-13-8-14-16-1-12 8-22 21-22Z" fill="url(#c_shell)" stroke="#5C3A21" stroke-width="2.6"/>
    <path d="M32 14v36M22 17l5 33M42 17l-5 33" stroke="#8C4F2F" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
    <ellipse cx="26" cy="22" rx="6" ry="2.5" fill="#FFF3E6" opacity="0.7"/>
    <circle cx="46" cy="16" r="3" fill="#FFD166" stroke="#5C3A21" stroke-width="1.6"/>
  </svg>`,
  n_che: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="c_che_ice" x1="14" y1="10" x2="50" y2="34" gradientUnits="userSpaceOnUse">
        <stop stop-color="#FF9FB2"/><stop offset="1" stop-color="#F26B8A"/>
      </linearGradient>
    </defs>
    <path d="M16 32c0-10 7-18 16-18s16 8 16 18H16Z" fill="url(#c_che_ice)" stroke="#5C3A21" stroke-width="2.5"/>
    <circle cx="32" cy="13" r="4" fill="#D93D59" stroke="#5C3A21" stroke-width="2"/>
    <ellipse cx="25" cy="22" rx="5" ry="2.2" fill="#FFE6EC" opacity="0.75"/>
    <path d="M12 32h40c-1 11-9 18-20 18s-19-7-20-18Z" fill="#FFF8F0" stroke="#5C3A21" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M25 50l-3 5h20l-3-5" fill="#E8D7C5" stroke="#5C3A21" stroke-width="2.2" stroke-linejoin="round"/>
  </svg>`,
  n_trasua: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="c_ts_cup" x1="18" y1="18" x2="46" y2="54" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E7BA8C"/><stop offset="1" stop-color="#B87D4B"/>
      </linearGradient>
    </defs>
    <path d="M35 20l5-12" stroke="#C84B31" stroke-width="5" stroke-linecap="round"/>
    <path d="M19 20h26l-3.5 31a4 4 0 0 1-4 3.5h-11a4 4 0 0 1-4-3.5L19 20Z" fill="url(#c_ts_cup)" stroke="#5C3A21" stroke-width="2.6" stroke-linejoin="round"/>
    <ellipse cx="32" cy="20" rx="14.5" ry="4.5" fill="#FFFDF9" stroke="#5C3A21" stroke-width="2.4"/>
    <circle cx="27" cy="48" r="2.8" fill="#4A2E1B"/>
    <circle cx="33" cy="49" r="2.8" fill="#4A2E1B"/>
    <circle cx="38" cy="46.5" r="2.6" fill="#4A2E1B"/>
    <circle cx="30" cy="43.5" r="2.5" fill="#4A2E1B"/>
    <path d="M24 27v13" stroke="#FFF4E5" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>
  </svg>`,
  n_tra: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="c_tra_liq" x1="18" y1="20" x2="46" y2="54" gradientUnits="userSpaceOnUse">
        <stop stop-color="#FFBC61"/><stop offset="1" stop-color="#E36D2B"/>
      </linearGradient>
    </defs>
    <path d="M34 19l6-11" stroke="#2D6A4F" stroke-width="4.2" stroke-linecap="round"/>
    <circle cx="44" cy="18" r="7" fill="#FF9F43" stroke="#5C3A21" stroke-width="2.2"/>
    <path d="M19 21h26l-3.5 30a4 4 0 0 1-4 3.5h-11a4 4 0 0 1-4-3.5L19 21Z" fill="url(#c_tra_liq)" stroke="#5C3A21" stroke-width="2.6" stroke-linejoin="round"/>
    <ellipse cx="32" cy="21" rx="14.5" ry="4.2" fill="#FFFDF9" stroke="#5C3A21" stroke-width="2.4"/>
    <rect x="25" y="29" width="7" height="7" rx="2" fill="#FFF7EC" opacity="0.7" transform="rotate(14 28.5 32.5)"/>
    <rect x="33" y="37" width="7" height="7" rx="2" fill="#FFF7EC" opacity="0.65" transform="rotate(-10 36.5 40.5)"/>
  </svg>`,
  n_cafe: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="c_cf_cup" x1="14" y1="24" x2="48" y2="50" gradientUnits="userSpaceOnUse">
        <stop stop-color="#FFFFFF"/><stop offset="1" stop-color="#E6D5C3"/>
      </linearGradient>
    </defs>
    <path d="M24 17c-2-3 2-5 0-8M33 16c-2-3 2-5 0-8" stroke="#D9C4B4" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M44 27h5a5 5 0 0 1 5 5v3a5 5 0 0 1-5 5h-5" stroke="#5C3A21" stroke-width="2.8" fill="none"/>
    <path d="M14 24h30v14c0 8-6.5 13-15 13s-15-5-15-13V24Z" fill="url(#c_cf_cup)" stroke="#5C3A21" stroke-width="2.6"/>
    <ellipse cx="29" cy="24" rx="15" ry="4.8" fill="#6F4427" stroke="#5C3A21" stroke-width="2.4"/>
    <ellipse cx="25" cy="23.5" rx="5" ry="1.8" fill="#A9744F" opacity="0.7"/>
    <path d="M11 53h36" stroke="#5C3A21" stroke-width="3" stroke-linecap="round"/>
  </svg>`,
  n_matcha: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="c_mt_liq" x1="16" y1="22" x2="48" y2="52" gradientUnits="userSpaceOnUse">
        <stop stop-color="#A8DB8E"/><stop offset="1" stop-color="#4B8B55"/>
      </linearGradient>
    </defs>
    <path d="M16 24h32l-3 25a4.5 4.5 0 0 1-4.5 4h-17a4.5 4.5 0 0 1-4.5-4L16 24Z" fill="url(#c_mt_liq)" stroke="#5C3A21" stroke-width="2.6"/>
    <path d="M14 24c0-5 5-8 11-7 3-3 11-3 14 0 6-1 11 2 11 7 0 3-2 4.5-5 4.5H19c-3 0-5-1.5-5-4.5Z" fill="#FFFDF9" stroke="#5C3A21" stroke-width="2.4"/>
    <path d="M23 32v13" stroke="#E4F6D9" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>
  </svg>`,
  n_mat: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="c_dua" x1="14" y1="18" x2="50" y2="52" gradientUnits="userSpaceOnUse">
        <stop stop-color="#8FD694"/><stop offset="1" stop-color="#3E8E5A"/>
      </linearGradient>
    </defs>
    <path d="M35 23l8-13" stroke="#C84B31" stroke-width="4.2" stroke-linecap="round"/>
    <circle cx="32" cy="36" r="18" fill="url(#c_dua)" stroke="#5C3A21" stroke-width="2.6"/>
    <ellipse cx="32" cy="23" rx="11.5" ry="4.5" fill="#FFFDF9" stroke="#5C3A21" stroke-width="2.2"/>
    <ellipse cx="22" cy="35" rx="3.2" ry="6" fill="#D5F3D7" opacity="0.55" transform="rotate(18 22 35)"/>
  </svg>`,
  n_sinhto: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="c_st_liq" x1="18" y1="20" x2="46" y2="54" gradientUnits="userSpaceOnUse">
        <stop stop-color="#FFB5A7"/><stop offset="1" stop-color="#E56B6F"/>
      </linearGradient>
    </defs>
    <path d="M35 16l6-8" stroke="#2D6A4F" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M19 23h26l-3.5 28a4 4 0 0 1-4 3.5h-11a4 4 0 0 1-4-3.5L19 23Z" fill="url(#c_st_liq)" stroke="#5C3A21" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M17 23c0-6 6-10 15-10s15 4 15 10H17Z" fill="#FFF9F4" stroke="#5C3A21" stroke-width="2.4"/>
    <path d="M24 30v14" stroke="#FFE5E0" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>
  </svg>`,
  store: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="c_st_wall" x1="14" y1="26" x2="50" y2="54" gradientUnits="userSpaceOnUse">
        <stop stop-color="#FFFDF9"/><stop offset="1" stop-color="#F1E1CE"/>
      </linearGradient>
    </defs>
    <rect x="14" y="28" width="36" height="24" rx="4" fill="url(#c_st_wall)" stroke="#5C3A21" stroke-width="2.6"/>
    <path d="M10 28l5-13h34l5 13c0 4-3.5 6-7 6s-6-2-7-5c-1 3-4 5-8 5s-7-2-8-5c-1 3-4 5-7 5s-7-2-7-6Z" fill="#D9593C" stroke="#5C3A21" stroke-width="2.6" stroke-linejoin="round"/>
    <rect x="26" y="38" width="12" height="14" rx="2" fill="#E9A08F" stroke="#5C3A21" stroke-width="2.2"/>
  </svg>`
};

/* Cập nhật ic() và dishIc() ưu tiên SVG3D: */
const ic = (n, s = 18) => SVG3D[n]
  ? `<span class="inline-flex items-center justify-center shrink-0" style="width:${s}px;height:${s}px" aria-hidden="true">${SVG3D[n]}</span>`
  : (EMO[n]
    ? `<span class="emo" style="font-size:${s}px" aria-hidden="true">${EMO[n]}</span>`
    : `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.pin}</svg>`);

const dishIc = (d, s = 26) => {
  const key = d && (SVG3D[d.id] ? d.id : (SVG3D[d.ic] ? d.ic : null));
  if (key) return `<span class="inline-flex items-center justify-center shrink-0" style="width:${s}px;height:${s}px" aria-hidden="true">${SVG3D[key]}</span>`;
  return `<span class="emo" style="font-size:${s}px" aria-hidden="true">${(d && (DISH_EMO[d.id] || EMO[d.ic])) || '🍽️'}</span>`;
};
