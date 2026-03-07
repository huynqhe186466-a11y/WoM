export interface GreetingData {
  name: string;
  message: string;
  images: string[];
}

export const defaultGreeting: GreetingData = {
  name: 'Bạn',
  message:
  'Chúc bạn một ngày 8/3 thật rạng rỡ, ngập tràn niềm vui và hạnh phúc. Hãy luôn tự tin, xinh đẹp và tỏa sáng theo cách riêng của mình nhé! 🌸✨',
  images: [
  'https://images.unsplash.com/photo-1520763185298-1b434c919102?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1508759073847-92cb08cecb66?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1550005809-91ad75fb315f?q=80&w=1000&auto=format&fit=crop']

};

export const specialNames = [
  'sỹ linh',
  'quân',
  'khánh',
  'dương huy',
  'dũng',
  'tuấn',
  'đức anh',
  'trường',
  'tuấn anh',
  'nguyễn huy'
];

export const specialGreeting: GreetingData = {
  name: 'Bạn',
  message: 'Đực rựa đi ra ngoài nhé',
  images: [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop'
  ]
};

export const greetingsList: Record<string, GreetingData> = {
  'hoàng cẩm chi': {
    name: 'Hoàng Cẩm Chi',
    message:
    'Chúc Chi ngày 8/3 luôn vui vẻ, xinh đẹp. Ngoài ra kì này không chậm kì! Thấy dạo này cũng ít khóc lại, cứ thế phát huy em nhé. bớt deadline và thêm nhiều niềm vui nha. Mãi keo! 💖🎀',
    images: [
    '/images/Chi/chi1.jpg',
    '/images/Chi/Chi2.jpg',
    '/images/Chi/chi3.jpg',
    '/images/Chi/chi4.jpg',
    '/images/Chi/chi5.jpg',
    '/images/Chi/chi6.jpg',
    '/images/Chi/chi8.jpg',
    '/images/Chi/chi10.jpg',
    '/images/Chi/chi12.jpg',
    '/images/Chi/chi14.jpg',
    '/images/Chi/chi16.jpg',
    '/images/Chi/chi18.jpg',
    '/images/Chi/chi20.jpg',
    '/images/Chi/chi22.jpg',
    '/images/Chi/chi24.jpg',
    '/images/Chi/chi26.jpg',
    '/images/Chi/chi28.jpg',
    '/images/Chi/chi30.jpg',
    '/images/Chi/chi32.jpg',
    '/images/Chi/chi34.jpg',
    '/images/Chi/chi38.jpg'
    ]

  },
  'mai thị thanh hoa': {
    name: 'Mai Thị Thanh Hoa',
    message:
    'Chúc Hoa 8/3 vui vẻ nhé! Chúc em luôn rạng ngời như hoa, việc học thuận lợi. Dạo này cũng thấy em ít xuất hiện🌻✨',
    images: [
    '/images/Hoa/hoa1.jpg',
    '/images/Hoa/hoa2.jpg',
    '/images/Hoa/hoa3.jpg',
    '/images/Hoa/hoa4.jpg',
    '/images/Hoa/hoa5.jpg',
    '/images/Hoa/hoa6.jpg',
    '/images/Hoa/hoa7.jpg',
    '/images/Hoa/hoa8.jpg'
    ]

  },
  'nguyễn lê minh tâm': {
    name: 'Nguyễn Lê Minh Tâm',
    message:
    'Chúc Tâm ngày 8/3 ngày càng xinh đẹp! Mong em luôn giữ nụ cười tươi tắn, Chán lắm, anh lại không có ảnh dìm của em. Mãi keo! 💖🎀',
    images: [
    '/images/Tâm/tam1.jpg',
    '/images/Tâm/tam2.jpg',
    '/images/Tâm/tam3.jpg',
    '/images/Tâm/tam5.jpg',
    '/images/Tâm/tam7.jpg',
    '/images/Tâm/tam9.jpg',
    '/images/Tâm/tam11.jpg'
    ]

  },
  'Trương Ngọc Anh': {
    name: 'Trương Ngọc Anh',
    message:
    'Chúc Ngọc Anh ngày 8/3 hết áp lực việc học, giữ tinh thần thoải mái để sau này còn chạy WaterDay với mọi người! Dạo này khổ lắm à. Không hiểu sao tìm ảnh của em mà ít vãi🎀',
    images: [
    '/images/NgocAnh/ngocanh1.jpg',
    '/images/NgocAnh/ngocanh2.jpg',
    '/images/NgocAnh/ngocanh3.jpg',
    '/images/NgocAnh/ngocanh4.jpg',
    '/images/NgocAnh/ngocanh5.jpg'
    ]

  },
  'hoàng thị thu thảo': {
    name: 'Hoàng Thị Thu Thảo',
    message:
    'Chúc Thảo 8/3 vui vẻ nhé! Chúc cậu lúc nào cũng giữ tinh thần vui vẻ, công việc thuận lợi và mong lần sau có người yêu thì giữu lâu lâu tí nhé. Bất ngờ ở ảnh cuối cùng nhé. Slay girl!✨',
    images: [
    '/images/Thảo/thao1.jpg',
    '/images/Thảo/thao2.jpg',
    '/images/Thảo/thao3.jpg',
    '/images/Thảo/thao4.jpg',
    '/images/Thảo/thao5.jpg',
    '/images/Thảo/thao6.jpg',
    '/images/Thảo/thao7.jpg',
    '/images/Thảo/thao8.jpg',
    '/images/Thảo/thao9.jpg',
    '/images/Thảo/thao10.jpg',
    '/images/Thảo/thao11.jpg',
    '/images/Thảo/thao12.jpg',
    '/images/Thảo/thao14.jpg',
    '/images/Thảo/thao16.jpg',
    '/images/Thảo/thao18.jpg',
    '/images/Thảo/thao20.jpg',
    '/images/Thảo/thao222.jpg'
    ]

  },
  'hoàng hương giang': {
    name: 'Hoàng Hương Giang',
    message:
    'Chúc Giang ngày 8/3 luôn xinh đẹp, rạng rỡ, tâm hòn thư thái để có danh hiệu Cóc Vàng! Em là một trong những người nhiều ảnh nhất đấy! 💖🎀',
    images: [
    '/images/Giang/giang1.jpg',
    '/images/Giang/giang2.jpg',
    '/images/Giang/giang3.jpg',
    '/images/Giang/giang4.jpg',
    '/images/Giang/giang6.jpg',
    '/images/Giang/giang7.jpg',
    '/images/Giang/giang8.jpg',
    '/images/Giang/giang9.jpg',
    '/images/Giang/giang10.jpg',
    '/images/Giang/giang11.jpg',
    '/images/Giang/giang12.jpg',
    '/images/Giang/giang13.jpg',
    '/images/Giang/giang14.jpg',
    '/images/Giang/giang15.jpg',
    '/images/Giang/giang16.jpg',
    '/images/Giang/giang18.jpg',
    '/images/Giang/giang20.jpg',
    '/images/Giang/giang22.jpg',
    '/images/Giang/giang24.jpg',
    '/images/Giang/giang26.jpg',
    '/images/Giang/giang28.jpg',
    '/images/Giang/giang30.jpg',
    '/images/Giang/giang32.jpg',
    '/images/Giang/giang38.jpg'
    ]

  },
  'đỗ thu hường': {
    name: 'Đỗ Thu Hường',
    message:
    'Chúc Hường 8/3 vui vẻ, rạng rỡ, và ngoài ra quan trọng ăn no, ngủ kỹ thì mình làm gì cũng được! Celeb girl! 🌻✨',
    images: [
    '/images/Hường/huong1.jpg',
    '/images/Hường/huong2.jpg',
    '/images/Hường/huong3.jpg',
    '/images/Hường/huong4.jpg',
    '/images/Hường/huong5.jpg',
    '/images/Hường/huong6.jpg',
    '/images/Hường/huong7.jpg',
    '/images/Hường/huong8.jpg',
    '/images/Hường/huong9.jpg',
    '/images/Hường/huong10.jpg',
    '/images/Hường/huong11.jpg',
    '/images/Hường/huong12.jpg',
    '/images/Hường/huong14.jpg',
    '/images/Hường/huong16.jpg',
    '/images/Hường/huong18.jpg',
    '/images/Hường/huong20.jpg',
    '/images/Hường/huong22.jpg',
    '/images/Hường/huong24.jpg'
    ]

  },
  'bùi thị ngọc bình': {
    name: 'Bùi Thị Ngọc Bình',
    message:
    'Chúc Bình ngày 8/3 vui vẻ, luôn trong trạng thái tốt nhất để kỳ nào cũng là Sinh viên xuất sắc! Mong những sự kiện sau của team em có thể giúp đỡ mọi người nhiều hơn. Mãi keo! 💖🎀',
    images: [
    '/images/Bình/binh1.jpg',
    '/images/Bình/binh2.jpg',
    '/images/Bình/binh3.jpg',
    '/images/Bình/binh4.jpg',
    '/images/Bình/binh5.jpg',
    '/images/Bình/binh7.jpg',
    '/images/Bình/binh9.jpg',
    '/images/Bình/binh11.jpg'
    ]

  },

  'phạm thị hoàng thương': {
    name: 'Phạm Thị Hoàng Thương',
    message:
    'Chúc Thương ngày 8/3 ăn no, ngủ kỹ, làm việc suôn sẻ, kiếm nhiều tiền! WaterDay năm nay chúc có thể là một trong những lí do mà Color Team được CLB phong trào xuất sắc nhất🎀',
    images: [
    '/images/Thương/thuong1.jpg',
    '/images/Thương/thuong2.jpg',
    '/images/Thương/thuong3.jpg',
    '/images/Thương/thuong4.jpg',
    '/images/Thương/thuong6.jpg',
    '/images/Thương/thuong8.jpg'
    
  ]

  }
  
};

export const getGreetingByName = (name: string): GreetingData => {
  const normalizedName = name.trim().toLowerCase();

  // Check for special names first
  if (specialNames.some(specialName => normalizedName.includes(specialName))) {
    return {
      ...specialGreeting,
      name: name.trim() || 'Bạn'
    };
  }

  // Try to find exact match
  if (greetingsList[normalizedName]) {
    return greetingsList[normalizedName];
  }

  // Try to find partial match with better logic
  for (const key in greetingsList) {
    const normalizedKey = key.toLowerCase();
    // Check if the input name contains the key or vice versa
    if (normalizedName.includes(normalizedKey) || normalizedKey.includes(normalizedName)) {
      return greetingsList[key];
    }

    // Check if key contains any significant words from the input
    const keyWords = normalizedKey.split(' ').filter(word => word.length > 1);
    const nameWords = normalizedName.split(' ').filter(word => word.length > 1);

    // If at least 2 words match, consider it a match
    const matchingWords = keyWords.filter(word => nameWords.some(nameWord => nameWord.includes(word) || word.includes(nameWord)));
    if (matchingWords.length >= 2) {
      return greetingsList[key];
    }

    // Special case: if input contains the last name and first name
    const lastName = keyWords[keyWords.length - 1]; // Last word is usually the first name
    if (nameWords.includes(lastName)) {
      return greetingsList[key];
    }
  }

  // Return default but with their actual name if provided
  return {
    ...defaultGreeting,
    name: name.trim() || 'Bạn'
  };
};