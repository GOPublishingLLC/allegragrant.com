// All the words the chart uses. Edit freely: nothing here affects the math.
// way = finishes the sentence "The Aries way: ..."
window.SIGNS=[
{n:'Aries',e:'fire',d:'March 21 to April 19',k:'brave, quick, all in',way:'fast, bold and straight to the point.',
 sun:'You go first. New things light you up, and you would much rather try and mess up than stand around wondering. Your challenge is finishing what you start, once the shiny part wears off.',
 moon:'Your feelings show up fast and loud, then blow over just as fast. Moving your body helps: run, dance, stomp around the yard. Then talk.',
 rising:'People meet you and think, okay, this one gets things done. You walk in like you already know where you’re going, even when you totally don’t.'},
{n:'Taurus',e:'earth',d:'April 20 to May 20',k:'steady, loyal, cozy',way:'slowly, steadily and with good snacks.',
 sun:'You’re the calm one people lean on. You love good food, soft blankets and doing things properly. Your challenge is change: sometimes the new way is worth a try.',
 moon:'You feel best when life is comfy and predictable. On a rough day, go for the simple stuff: a favorite meal, a favorite song, your softest hoodie.',
 rising:'You come across as calm and easy to be around. People relax near you without quite knowing why.'},
{n:'Gemini',e:'air',d:'May 21 to June 20',k:'curious, funny, chatty',way:'with a hundred questions and a joke.',
 sun:'Your brain has a lot of tabs open. You love learning, talking and finding out what everybody else is up to. Your challenge is slowing down long enough to go deep on one thing.',
 moon:'You figure out how you feel by talking about it. If there’s nobody around, write it down. Naming a feeling takes some of the air out of it.',
 rising:'You’re easy to talk to, and you usually have something funny to say. People remember you as the one who asked good questions.'},
{n:'Cancer',e:'water',d:'June 21 to July 22',k:'caring, protective, deep',way:'gently, and with a very long memory.',
 sun:'You take care of your people. You notice when someone’s having a bad day before they say a word. Your challenge is letting them take care of you, too.',
 moon:'You feel things deeply, and you remember them. Home is your charging station. It’s okay to pull into your shell for a bit, as long as you come back out.',
 rising:'You seem gentle and a little shy at first. Once people earn your trust, they find out how funny and fierce you are.'},
{n:'Leo',e:'fire',d:'July 23 to August 22',k:'warm, creative, bighearted',way:'with heart, and maybe a little drama.',
 sun:'You’ve got sparkle, and you share it. You love to make people laugh, make things and make a big deal of your friends. Your challenge is remembering you’re still great when nobody’s clapping.',
 moon:'You need to feel seen. When you’re hurt, you might act like you’re fine. Tell someone you trust. A real compliment goes a long way with you, and it’s okay to ask for one.',
 rising:'You light up a room, whether or not you mean to. People notice your smile, your hair, your laugh. Something about you says main character.'},
{n:'Virgo',e:'earth',d:'August 23 to September 22',k:'smart, helpful, careful',way:'carefully, and usually with a list.',
 sun:'You notice the details everybody else misses, and you love to fix things and help. Your challenge is going easy on yourself. Done is allowed to be better than perfect.',
 moon:'Worry is the thing to watch. When your head gets noisy, do one small useful thing: tidy a drawer, make a list, pet the dog. Small counts.',
 rising:'You come across as thoughtful and put together. People ask you for help because you look like you’d know. (You often do.)'},
{n:'Libra',e:'air',d:'September 23 to October 22',k:'fair, friendly, artsy',way:'fairly, kindly and with great taste.',
 sun:'You want things to be fair, and you want them to look nice. You can see both sides of almost anything. Your challenge is picking one, and saying what you want out loud.',
 moon:'Fighting wears you out. You feel best when everyone’s getting along, but keeping the peace isn’t your job every single day. Your feelings get a vote.',
 rising:'You seem friendly and easygoing, and you’ve got style. People like you quickly.'},
{n:'Scorpio',e:'water',d:'October 23 to November 21',k:'intense, loyal, private',way:'deeply, or not at all.',
 sun:'You don’t do halfway. You’re loyal, you’re private, and you can always tell when somebody’s faking. Your challenge is trust: you can let good people in, a little at a time.',
 moon:'Your feelings are big, and you tend to keep them hidden. Pick one safe person and tell them the real version. You don’t have to carry it all by yourself.',
 rising:'You seem quiet and a bit mysterious. People wonder what you’re thinking. You get to decide who finds out.'},
{n:'Sagittarius',e:'fire',d:'November 22 to December 21',k:'adventurous, honest, hopeful',way:'like it’s the start of an adventure.',
 sun:'You want to see everything, learn everything and laugh the whole way there. You tell the truth, sometimes a bit too fast. Your challenge is thinking for one second before you say it.',
 moon:'You bounce back. When you’re down, you need space, fresh air and something to look forward to. Just don’t joke your way past a feeling that needs a minute.',
 rising:'You come across as fun and up for anything. People figure you’ve got good stories, and they’re right.'},
{n:'Capricorn',e:'earth',d:'December 22 to January 19',k:'determined, wise, dry humor',way:'patiently, one step at a time.',
 sun:'You play the long game. You set a goal and quietly climb toward it. Secretly, you’re also one of the funniest people in the room. Your challenge is remembering to rest and play.',
 moon:'You like to handle things yourself, and you might seem fine when you’re not. Asking for help isn’t giving up. It’s a very smart strategy.',
 rising:'You seem older than you are. Grown-ups trust you with things. It’s also completely okay to be a kid.'},
{n:'Aquarius',e:'air',d:'January 20 to February 18',k:'original, kind, inventive',way:'in a way nobody else thought of.',
 sun:'You’re your own person. You care about big ideas and about people being treated right. Your challenge is letting people get close, not just liking humans in general.',
 moon:'You might need to think about a feeling before you can feel it. That’s fine. Take your alone time, then check back in with your people.',
 rising:'You stand out without trying. People notice there’s something different about you, and it’s the good kind of different.'},
{n:'Pisces',e:'water',d:'February 19 to March 20',k:'dreamy, kind, creative',way:'softly, with a head full of dreams.',
 sun:'You’ve got a huge imagination and a huge heart. You soak up music, stories and other people’s moods. Your challenge is knowing which feelings are actually yours.',
 moon:'You feel everything. Quiet time isn’t weird, it’s how you rinse off the day. Draw, listen to music, take a long bath, stare out a window.',
 rising:'You seem gentle and a little dreamy, like you’re half in another world. People feel safe telling you things.'}
];
window.PLANETS=[
{n:'Sun',a:'the core of who you are'},
{n:'Moon',a:'your feelings, and what makes you feel safe'},
{n:'Mercury',a:'how you think, talk and learn'},
{n:'Venus',a:'what you love, and how you treat your friends'},
{n:'Mars',a:'your energy, and what you do when you’re mad'},
{n:'Jupiter',a:'where you feel lucky and want to grow'},
{n:'Saturn',a:'what takes practice, and pays off later'},
{n:'Uranus',a:'how your age group shakes things up',g:1},
{n:'Neptune',a:'what your age group dreams about',g:1},
{n:'Pluto',a:'the big changes your age group will make',g:1}
];
window.HOUSES=['you, and how you show up','your stuff, and what matters to you','talking, learning, brothers and sisters','home and family','fun, art and play','everyday habits, school and pets','best friends and teamwork','secrets, trust and big feelings','travel and big ideas','goals, and what you’re known for','your friend group and your hopes','dreams, rest and alone time'];
window.ELEMENTS={fire:'You’ve got plenty of spark. You like action, and you like it now.',earth:'You’re grounded. You like things you can touch, build and count on.',air:'You live in ideas. You like to think it through, then talk it through.',water:'You run on feelings. You pick up on things other people miss.'};
// One line for each planet in each sign, Aries through Pisces.
window.LINES={
Mercury:['You think fast and say it faster. You learn best by jumping in.','You take your time to learn something, and then you’ve got it for good.','You’re quick with words and jokes, and curious about pretty much everything.','You remember how things felt, not just what happened. You’re a great listener.','You tell a story like it’s a show. People pay attention.','You spot the mistake everybody else missed. You learn by breaking things into steps.','You see both sides and choose your words kindly.','You ask the question under the question. Secrets are safe with you.','You love a big idea, and you say what you mean.','You think before you talk, and you like a plan that works.','Your ideas come from way out there, and they’re often really good.','You think in pictures, stories and songs.'],
Venus:['You make friends fast, and you’re the first to stick up for them.','You’re a loyal friend who loves cozy hangouts and good food.','You love friends who make you laugh and never run out of things to say.','You look after your friends like family.','You’re generous, you’re fun, and you make your friends feel like stars.','You show you care by helping, and by remembering the little things.','You love beautiful things and hate leaving anyone out.','You’d rather have two real friends than twenty so-so ones.','You love friends who’ll say yes to an adventure.','You take friendship seriously, and you show up when it counts.','You like people for being different. Everybody’s welcome at your table.','You’re gentle and kind, and you see the best in people.'],
Mars:['You’ve got energy to burn. When you’re mad, everybody knows, and then it’s over.','You’re slow to get mad and slow to get over it. You don’t quit.','Your energy goes in ten directions. When you’re mad, you argue it out.','You fight hardest for the people you love. When you’re hurt, you go quiet.','You go big. When you’re mad, there may be a scene.','You get things done one careful step at a time. Being mad makes you clean something.','You hate a fight, so you may say “it’s fine” when it isn’t. Speak up.','You’ve got serious willpower. When you’re mad, you go silent, and you remember.','You need to move, explore and play. You get mad quickly and laugh soon after.','You work hard and stay cool. You’d rather win than yell.','You do things your own way. Being bossed around makes you maddest.','You go with the flow. When you’re upset, making art or music helps.'],
Jupiter:['Good things happen when you’re brave enough to go first.','Good things happen when you’re patient and stick with it.','Good things happen when you ask questions and share what you know.','Good things happen when you take care of people.','Good things happen when you let people see what you can do.','Good things happen when you help out and get a little better every day.','Good things happen when you team up with somebody.','Good things happen when you go deep on something you really care about.','Good things happen when you explore, read and try new places.','Good things happen when you set a goal and keep climbing.','Good things happen when you find your people and share your odd ideas.','Good things happen when you use your imagination and your kindness.'],
Saturn:['You’re practicing patience, and being brave without rushing.','You’re practicing feeling like you’re enough, whatever you’ve got.','You’re practicing focus, and finishing the thought.','You’re practicing asking for comfort when you need it.','You’re practicing being proud of yourself, even with no audience.','You’re practicing letting “good enough” be good enough.','You’re practicing being fair to yourself as well as everybody else.','You’re practicing trusting people, one small step at a time.','You’re practicing keeping promises, even when something shinier comes along.','You’re practicing working hard and still making time to play.','You’re practicing fitting in and being yourself at the same time.','You’re practicing saying no, and keeping some energy for you.']
};
// Where the middle of each symbol sits, so symbols land dead center.
window.MID={"0": [0.465, 0.362], "1": [0.435, 0.365], "2": [0.425, 0.349], "3": [0.471, 0.357], "4": [0.382, 0.246], "5": [0.434, 0.254], "6": [0.469, 0.348], "7": [0.477, 0.262], "8": [0.395, 0.35], "9": [0.483, 0.261], "10": [0.47, 0.35], "11": [0.407, 0.376], "13": [0.281, 0.354], "14": [0.259, 0.354], "15": [0.259, 0.328], "16": [0.308, 0.267], "17": [0.34, 0.353], "18": [0.301, 0.38], "19": [0.385, 0.351], "20": [0.406, 0.327], "21": [0.249, 0.357]};
