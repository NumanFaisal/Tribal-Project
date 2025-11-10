export interface Guide {
  id: string;
  title: string;
  content: string;
  category: string;
}

export const guides: Record<string, Guide[]> = {
  en: [
    {
      id: '1',
      title: 'First Aid for Cuts and Wounds',
      content: `# First Aid for Cuts and Wounds

1. **Wash your hands** with soap and clean water
2. **Stop the bleeding** by pressing clean cloth firmly on the wound
3. **Clean the wound** gently with clean water
4. **Apply antiseptic** if available
5. **Cover with bandage** or clean cloth
6. **See a doctor** if bleeding doesn't stop or wound is deep

**Warning:** Deep cuts may need stitches. Go to clinic immediately.`,
      category: 'first-aid'
    },
    {
      id: '2',
      title: 'Managing Fever at Home',
      content: `# Managing Fever at Home

1. **Rest** - Get plenty of sleep
2. **Drink fluids** - Water, coconut water, ORS
3. **Sponge bath** with lukewarm water
4. **Light clothing** - Don't cover too much
5. **Monitor temperature** every 4 hours

**See a doctor if:**
- Fever above 103°F (39.4°C)
- Fever lasts more than 3 days
- Severe headache or stiff neck
- Difficulty breathing
- Rash appears`,
      category: 'common-illness'
    },
    {
      id: '3',
      title: 'Hand Washing Guide',
      content: `# Proper Hand Washing

**When to wash:**
- Before eating or cooking
- After using toilet
- After touching animals
- When hands look dirty

**How to wash:**
1. Wet hands with clean water
2. Apply soap
3. Rub palms together
4. Rub between fingers
5. Clean under nails
6. Rub for 20 seconds
7. Rinse with clean water
8. Dry with clean cloth

**Tip:** Sing a short song to count 20 seconds!`,
      category: 'hygiene'
    },
    {
      id: '4',
      title: 'Healthy Eating Tips',
      content: `# Healthy Eating for Good Health

**Eat a variety of foods:**
- Include fruits and vegetables daily
- Eat whole grains like rice, wheat, millet
- Include protein: beans, lentils, eggs, fish
- Add dairy products if available

**Drink enough water:**
- Drink 6-8 glasses of water daily
- More water in hot weather
- Clean, safe water is important

**Avoid too much:**
- Junk food and sweets
- Too much salt
- Too much oil and fried food

**Eating schedule:**
- Eat 3 meals a day
- Don't skip breakfast
- Eat at regular times`,
      category: 'nutrition'
    },
    {
      id: '5',
      title: 'Preventing Common Illnesses',
      content: `# How to Prevent Common Illnesses

**Stay clean:**
- Wash hands regularly
- Keep body and clothes clean
- Keep house and surroundings clean

**Drink safe water:**
- Boil water or use filtered water
- Store water in clean containers
- Cover water containers

**Eat healthy:**
- Wash fruits and vegetables before eating
- Cook food properly
- Eat fresh food

**Get vaccinated:**
- Follow vaccination schedule
- Get regular health checkups
- Protect children with vaccines

**Avoid infections:**
- Stay away from sick people
- Cover mouth when coughing
- Use mosquito nets to prevent malaria`,
      category: 'prevention'
    },
    {
      id: '6',
      title: 'Oral Hygiene Guide',
      content: `# Taking Care of Your Teeth

**Brush your teeth:**
- Brush twice daily: morning and night
- Use clean water and toothpaste
- Brush for 2-3 minutes
- Brush all sides of teeth

**When to brush:**
- After eating meals
- Before going to bed
- After eating sweets

**Replace toothbrush:**
- Change every 3 months
- Use soft bristles
- Keep brush clean and dry

**Visit dentist:**
- Get checkup every 6 months
- Fix cavities early
- Clean teeth professionally

**Avoid:**
- Too much sugar and sweets
- Tobacco and betel nuts
- Very hot or cold foods`,
      category: 'hygiene'
    },
    {
      id: '7',
      title: 'Diarrhea Treatment at Home',
      content: `# Treating Diarrhea at Home

**Drink plenty of fluids:**
- Drink ORS (Oral Rehydration Solution)
- Drink clean water
- Drink coconut water
- Avoid milk and dairy

**Eat light foods:**
- Eat rice, bread, bananas
- Eat boiled vegetables
- Avoid spicy and oily food
- Eat small meals frequently

**Rest:**
- Rest at home
- Don't do heavy work
- Sleep well

**See a doctor if:**
- Diarrhea lasts more than 3 days
- Blood in stool
- Severe dehydration
- High fever
- Cannot drink fluids`,
      category: 'common-illness'
    },
    {
      id: '8',
      title: 'Safe Drinking Water',
      content: `# Safe Drinking Water Guide

**How to make water safe:**
1. **Boil water** - Boil for 5 minutes, let cool
2. **Use water filter** - Clean filter regularly
3. **Add chlorine** - Use water purification tablets
4. **Store safely** - Use clean, covered containers

**Storage tips:**
- Keep containers covered
- Don't touch water with hands
- Use clean ladle or cup
- Clean containers regularly

**Signs of unsafe water:**
- Bad smell
- Cloudy or colored
- Has floating particles
- Stored in dirty container

**Always use safe water for:**
- Drinking
- Cooking
- Washing fruits/vegetables
- Making baby food`,
      category: 'prevention'
    }
  ],
  ho: [
    {
      id: '1',
      title: 'ᱜᱷᱟᱣ ᱞᱟᱹᱜᱤᱫ ᱯᱟᱹᱦᱤᱞ ᱜᱚᱲᱚ',
      content: `# ᱜᱷᱟᱣ ᱞᱟᱹᱜᱤᱫ ᱯᱟᱹᱦᱤᱞ ᱜᱚᱲᱚ

1. **ᱛᱤᱭᱚᱜ ᱢᱮ** - ᱥᱟᱵᱚᱱ ᱛᱮ ᱛᱤ ᱥᱟᱯᱷᱟ ᱢᱮ
2. **ᱢᱟᱭᱟᱢ ᱛᱤᱝᱜᱩ** - ᱥᱟᱯᱷᱟ ᱠᱚᱯᱚᱲ ᱛᱮ ᱫᱚᱵᱟᱣ ᱢᱮ
3. **ᱜᱷᱟᱣ ᱥᱟᱯᱷᱟ** - ᱥᱟᱯᱷᱟ ᱫᱟᱜ ᱛᱮ ᱜᱷᱟᱣ ᱥᱟᱯᱷᱟ ᱢᱮ
4. **ᱫᱟᱹᱣᱟᱹᱭ ᱞᱟᱜᱟᱣ** - ᱮᱱᱴᱤᱥᱮᱯᱴᱤᱠ
5. **ᱞᱩᱜᱟᱹ ᱞᱟᱹᱯᱷᱹᱜ** - ᱯᱮᱴᱤ ᱞᱟᱹᱯᱷᱹᱜ ᱢᱮ

**ᱪᱮᱛᱟᱣᱱᱤ:** ᱜᱟᱺᱦᱤᱨ ᱜᱷᱟᱣ ᱞᱮᱠᱷᱟᱱ ᱰᱟᱹᱠᱛᱚᱨ ᱧᱮᱞ ᱢᱮ`,
      category: 'first-aid'
    },
    {
      id: '2',
      title: 'ᱡᱚᱨ ᱞᱟᱹᱜᱤᱫ ᱜᱚᱲᱚ',
      content: `# ᱡᱚᱨ ᱞᱟᱹᱜᱤᱫ ᱜᱚᱲᱚ

1. **ᱟᱨᱟᱢ** - ᱜᱷᱩᱢᱟᱹᱣ ᱢᱮ
2. **ᱫᱟᱜ ᱩᱱᱩᱢ** - ᱫᱟᱜ, ᱰᱟᱵᱽ ᱫᱟᱜ
3. **ᱤᱥᱤᱱ ᱫᱟᱜ ᱛᱮ ᱛᱤᱨᱚᱭ** - ᱜᱚᱜ ᱫᱟᱜ ᱛᱮ
4. **ᱦᱟᱞᱠᱟ ᱠᱚᱯᱚᱲ** - ᱵᱟᱹᱲᱛᱤ ᱞᱩᱜᱟᱹ ᱦᱚᱸ ᱵᱟᱝ

**ᱰᱟᱹᱠᱛᱚᱨ ᱧᱮᱞ ᱢᱮ:**
- 103°F ᱠᱷᱚᱱ ᱵᱟᱹᱲᱛᱤ ᱡᱚᱨ
- 3 ᱫᱤᱱ ᱠᱷᱚᱱ ᱵᱟᱹᱲᱛᱤ ᱡᱚᱨ`,
      category: 'common-illness'
    },
    {
      id: '3',
      title: 'ᱛᱤ ᱫᱷᱳᱣ ᱜᱟᱭᱤᱰ',
      content: `# ᱛᱤ ᱫᱷᱳᱣ

**ᱪᱮᱫ ᱚᱠᱛᱚ:**
- ᱡᱚᱢ ᱞᱟᱹᱜᱤᱫ ᱞᱟᱦᱟ
- ᱫᱟᱜ ᱜᱷᱚᱨ ᱠᱷᱚᱱ ᱛᱟᱭᱚᱢ

**ᱪᱮᱫ ᱞᱮᱠᱟ:**
1. ᱫᱟᱜ ᱛᱮ ᱛᱤᱭᱚᱜ ᱢᱮ
2. ᱥᱟᱵᱚᱱ ᱞᱟᱜᱟᱣ ᱢᱮ
3. 20 ᱥᱮᱠᱮᱱᱰ ᱜᱷᱚᱥᱟ ᱢᱮ
4. ᱫᱟᱜ ᱛᱮ ᱜᱷᱚᱥᱟᱣ ᱢᱮ
5. ᱥᱟᱯᱷᱟ ᱠᱚᱯᱚᱲ ᱛᱮ ᱛᱤᱨᱚᱭ`,
      category: 'hygiene'
    }
  ],
  gondi: [
    {
      id: '1',
      title: 'घाव के लिए प्राथमिक उपचार',
      content: `# घाव के लिए प्राथमिक उपचार

1. **हाथ धोएं** - साबुन से हाथ साफ करें
2. **खून रोकें** - साफ कपड़े से दबाएं
3. **घाव साफ करें** - साफ पानी से
4. **दवा लगाएं** - एंटीसेप्टिक
5. **पट्टी बांधें** - साफ पट्टी

**चेतावनी:** गहरा घाव हो तो तुरंत डॉक्टर के पास जाएं`,
      category: 'first-aid'
    },
    {
      id: '2',
      title: 'बुखार का इलाज',
      content: `# बुखार का इलाज

1. **आराम करें** - खूब सोएं
2. **पानी पिएं** - ज्यादा पानी
3. **गीले कपड़े** से पोंछें
4. **हल्के कपड़े** पहनें

**डॉक्टर दिखाएं:**
- 103°F से ज्यादा बुखार
- 3 दिन से ज्यादा बुखार`,
      category: 'common-illness'
    },
    {
      id: '3',
      title: 'हाथ धोने का तरीका',
      content: `# हाथ धोने का सही तरीका

**कब धोएं:**
- खाना खाने से पहले
- शौचालय के बाद

**कैसे धोएं:**
1. पानी से हाथ गीला करें
2. साबुन लगाएं
3. 20 सेकंड रगड़ें
4. पानी से धोएं
5. साफ कपड़े से पोंछें`,
      category: 'hygiene'
    }
  ]
};
