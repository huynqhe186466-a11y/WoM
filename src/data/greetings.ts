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

export const greetingsList: Record<string, GreetingData> = {
  'hoàng cẩm chi': {
    name: 'Hoàng Cẩm Chi',
    message:
    'Chúc Hoàng Cẩm Chi ngày 8/3 siêu cấp đáng yêu! Mong cậu luôn giữ nụ cười tươi tắn, bớt deadline và thêm nhiều niềm vui nha. Mãi keo! 💖🎀',
    images: [
    'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1485875437342-9b39470b3d95?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=1000&auto=format&fit=crop']

  },
  'mai thị thanh hoa': {
    name: 'Mai Thị Thanh Hoa',
    message:
    'Mai Thị Thanh Hoa ơi, 8/3 vui vẻ nhé! Chúc cậu luôn rạng ngời như hoa hướng dương, công việc thuận lợi và sớm có người yêu (nếu chưa có nha hihi). Slay girl! 🌻✨',
    images: [
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1000&auto=format&fit=crop']

  },
  'minh tâm': {
    name: 'Minh Tâm',
    message:
    'Chúc Minh Tâm ngày 8/3 siêu cấp đáng yêu! Mong cậu luôn giữ nụ cười tươi tắn, bớt deadline và thêm nhiều niềm vui nha. Mãi keo! 💖🎀',
    images: [
    'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1485875437342-9b39470b3d95?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=1000&auto=format&fit=crop']

  },
  'hoàng thị thu thảo': {
    name: 'Hoàng Thị Thu Thảo',
    message:
    'Hoàng Thị Thu Thảo ơi, 8/3 vui vẻ nhé! Chúc cậu luôn rạng ngời như hoa hướng dương, công việc thuận lợi và sớm có người yêu (nếu chưa có nha hihi). Slay girl! 🌻✨',
    images: [
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1000&auto=format&fit=crop']

  },
  'hoàng hương giang': {
    name: 'Hoàng Hương Giang',
    message:
    'Chúc Hoàng Hương Giang ngày 8/3 siêu cấp đáng yêu! Mong cậu luôn giữ nụ cười tươi tắn, bớt deadline và thêm nhiều niềm vui nha. Mãi keo! 💖🎀',
    images: [
    'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1485875437342-9b39470b3d95?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=1000&auto=format&fit=crop']

  },
  'đỗ thu hường': {
    name: 'Đỗ Thu Hường',
    message:
    'Đỗ Thu Hường ơi, 8/3 vui vẻ nhé! Chúc cậu luôn rạng ngời như hoa hướng dương, công việc thuận lợi và sớm có người yêu (nếu chưa có nha hihi). Slay girl! 🌻✨',
    images: [
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1000&auto=format&fit=crop']

  },
  'bừi thị ngọc bình': {
    name: 'Bùi Thị Ngọc Bình',
    message:
    'Chúc Bùi Thị Ngọc Bình ngày 8/3 siêu cấp đáng yêu! Mong cậu luôn giữ nụ cười tươi tắn, bớt deadline và thêm nhiều niềm vui nha. Mãi keo! 💖🎀',
    images: [
    'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1485875437342-9b39470b3d95?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=1000&auto=format&fit=crop']

  },

  'Phạm Thị Hoàng Thương': {
    name: 'Phạm Thị Hoàng Thương',
    message:
    'Chúc Phạm Thị Hoàng Thương ngày 8/3 siêu cấp đáng yêu! Mong cậu luôn giữ nụ cười tươi tắn, bớt deadline và thêm nhiều niềm vui nha. Mãi keo! 💖🎀',
    images: [
    'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1485875437342-9b39470b3d95?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=1000&auto=format&fit=crop']

  }
  
};

export const getGreetingByName = (name: string): GreetingData => {
  const normalizedName = name.trim().toLowerCase();

  // Try to find exact match
  if (greetingsList[normalizedName]) {
    return greetingsList[normalizedName];
  }

  for (const key in greetingsList) {
    if (normalizedName.includes(key)) {
      return greetingsList[key];
    }
  }

  // Return default but with their actual name if provided
  return {
    ...defaultGreeting,
    name: name.trim() || 'Bạn'
  };
};