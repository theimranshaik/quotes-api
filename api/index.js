const quotesData = [
    // 1-10: Startups & Vision
    ["The best way to predict the future is to invent it.", "Alan Kay", "startup"],
    ["Startups are not about ideas, they’re about making ideas happen.", "Scott Belsky", "startup"],
    ["A startup is a company designed to grow fast.", "Paul Graham", "startup"],
    ["People don’t buy what you do; they buy why you do it.", "Simon Sinek", "management"],
    ["Chase the vision, not the money.", "Tony Hsieh", "startup"],
    ["Your startup should solve a real problem.", "Aaron Levie", "startup"],
    ["Purpose is the reason you journey. Passion is the fire that lights the way.", "Unknown", "culture"],
    ["Big businesses start small.", "Richard Branson", "startup"],
    ["Dream big. Start small. Move fast.", "Unknown", "startup"],
    ["Vision without execution is hallucination.", "Thomas Edison", "management"],

    // 11-20: Innovation & Creativity
    ["Innovation distinguishes between a leader and a follower.", "Steve Jobs", "management"],
    ["The secret to creativity is knowing how to hide your sources.", "Albert Einstein", "product"],
    ["Do not be embarrassed by your failures, learn from them and start again.", "Richard Branson", "culture"],
    ["If you’re not embarrassed by the first version of your product, you’ve launched too late.", "Reid Hoffman", "product"],
    ["Creativity is intelligence having fun.", "Albert Einstein", "product"],
    ["Disruption is the new normal.", "Unknown", "startup"],
    ["An idea that is not dangerous is unworthy of being called an idea at all.", "Oscar Wilde", "product"],
    ["The true startup advantage is speed and agility.", "Unknown", "startup"],
    ["Make something people want.", "Paul Graham", "product"],
    ["Great companies are built on great products.", "Elon Musk", "product"],

    // 21-30: Leadership, Culture, & Teams
    ["Great things in business are never done by one person.", "Steve Jobs", "culture"],
    ["Hire people who are better than you.", "David Ogilvy", "management"],
    ["Leadership is the capacity to translate vision into reality.", "Warren Bennis", "management"],
    ["Culture eats strategy for breakfast.", "Peter Drucker", "culture"],
    ["Surround yourself with people who challenge you.", "Reed Hastings", "culture"],
    ["A company is only as strong as its team.", "Unknown", "culture"],
    ["The way a team plays as a whole determines its success.", "Babe Ruth", "culture"],
    ["Build a team that shares your mission.", "Unknown", "culture"],
    ["Leadership is action, not position.", "Donald McGannon", "management"],
    ["Empowered teams create extraordinary startups.", "Unknown", "culture"],

    // 31-40: Risk, Failure, & Resilience
    ["Failure is simply the opportunity to begin again.", "Henry Ford", "culture"],
    ["Only those who dare to fail greatly can ever achieve greatly.", "Robert F. Kennedy", "management"],
    ["Fail fast, learn faster.", "Eric Ries", "startup"],
    ["Every startup is a rollercoaster.", "Unknown", "startup"],
    ["Risk more than others think is safe.", "Howard Schultz", "management"],
    ["The biggest risk is not taking any risk.", "Mark Zuckerberg", "management"],
    ["Success is stumbling from failure to failure with no loss of enthusiasm.", "Winston Churchill", "culture"],
    ["Mistakes are proof that you are trying.", "Unknown", "culture"],
    ["Failure is data.", "Unknown", "management"],
    ["Startups survive because founders refuse to quit.", "Unknown", "startup"],

    // 41-50: Execution & Hustle
    ["Ideas are easy. Execution is everything.", "John Doerr", "management"],
    ["Done is better than perfect.", "Sheryl Sandberg", "management"],
    ["Stay hungry, stay foolish.", "Steve Jobs", "culture"],
    ["Without hustle, talent only carries you so far.", "Gary Vaynerchuk", "marketing"],
    ["Success usually comes to those who are too busy to be looking for it.", "Henry David Thoreau", "culture"],
    ["Action is the foundational key to all success.", "Pablo Picasso", "management"],
    ["Discipline is choosing between what you want now and what you want most.", "Abraham Lincoln", "culture"],
    ["Execution eats strategy for breakfast.", "Unknown", "management"],
    ["The hard days are what make you stronger.", "Aly Raisman", "culture"],
    ["Work like there is someone working twenty-four hours a day to take it away from you.", "Mark Cuban", "growth"],

    // 51-60: Customer Obsession & Product
    ["Focus on the customer and all else will follow.", "Google Philosophy", "marketing"],
    ["Your most unhappy customers are your greatest source of learning.", "Bill Gates", "marketing"],
    ["Build something 100 people love, not something 1 million people kind of like.", "Brian Chesky", "product"],
    ["Customer feedback is the oxygen of startups.", "Unknown", "product"],
    ["Products are made in the factory, but brands are created in the mind.", "Walter Landor", "marketing"],
    ["Listen to your users relentlessly.", "Unknown", "marketing"],
    ["The customer rarely buys what the company thinks it sells.", "Peter Drucker", "marketing"],
    ["People ignore design that ignores people.", "Frank Chimero", "product"],
    ["A product solves problems; a brand builds trust.", "Unknown", "product"],
    ["Obsess over customers, not competitors.", "Jeff Bezos", "marketing"],

    // 61-70: Growth & Scaling
    ["Growth is never by mere chance.", "James Cash Penney", "growth"],
    ["Scale is built on systems.", "Unknown", "growth"],
    ["What gets measured gets managed.", "Peter Drucker", "management"],
    ["Growth and comfort do not coexist.", "Ginni Rometty", "growth"],
    ["Small daily improvements lead to stunning results.", "Robin Sharma", "growth"],
    ["Startups grow through relentless iteration.", "Unknown", "growth"],
    ["First do things that don’t scale.", "Paul Graham", "startup"],
    ["Growth hacking is about rapid experimentation.", "Sean Ellis", "growth"],
    ["Momentum compounds.", "Unknown", "growth"],
    ["Scaling too early is the root of many startup failures.", "Steve Blank", "growth"],

    // 71-80: Economics & Fundraising
    ["Entrepreneurship is living a few years of your life like most people won’t.", "Unknown", "startup"],
    ["Money follows value.", "Unknown", "finance"],
    ["Investors invest in people first.", "Unknown", "finance"],
    ["Bootstrapping builds discipline.", "Unknown", "finance"],
    ["Cash flow is more important than profit.", "Unknown", "finance"],
    ["Entrepreneurs are great at dealing with uncertainty.", "Robert Herjavec", "startup"],
    ["Fundraising is storytelling with numbers.", "Unknown", "finance"],
    ["Revenue is vanity, profit is sanity, cash is reality.", "Unknown", "finance"],
    ["The goal is not to raise money. The goal is to build a business.", "Unknown", "finance"],
    ["Every dollar raised comes with responsibility.", "Unknown", "finance"],

    // 81-90: Persistence & Work Ethic
    ["Success is not final; failure is not fatal.", "Winston Churchill", "culture"],
    ["Persistence guarantees that results are inevitable.", "Paramahansa Yogananda", "culture"],
    ["Never give up on something you can’t go a day without thinking about.", "Unknown", "culture"],
    ["The difference between winners and losers is persistence.", "Unknown", "culture"],
    ["Hard work beats talent when talent doesn’t work hard.", "Tim Notke", "culture"],
    ["Push yourself because no one else is going to do it for you.", "Unknown", "culture"],
    ["Motivation gets you started. Discipline keeps you going.", "Jim Rohn", "culture"],
    ["Entrepreneurship is endurance.", "Naval Ravikant", "startup"],
    ["Every problem is an opportunity in disguise.", "John Adams", "culture"],
    ["Keep going. Everything you need will come to you at the perfect time.", "Unknown", "culture"],

    // 91-100: Business Philosophy
    ["Stay paranoid. Stay alive.", "Andy Grove", "management"],
    ["Simplicity is the ultimate sophistication.", "Leonardo da Vinci", "product"],
    ["Speed matters in business.", "Bill Gates", "growth"],
    ["The startup journey is a marathon disguised as a sprint.", "Unknown", "startup"],
    ["Adaptability is survival.", "Unknown", "management"],
    ["Fortune favors the bold.", "Virgil", "culture"],
    ["Think differently.", "Apple Philosophy", "product"],
    ["Learning never exhausts the mind.", "Leonardo da Vinci", "culture"],
    ["Curiosity drives innovation.", "Unknown", "product"],
    ["Every expert was once a beginner.", "Helen Hayes", "culture"]
];

module.exports = (req, res) => {
  // 1. Set headers to prevent CORS browser blocks
  res.writeHead(200, { 
    'Content-Type': 'application/json', 
    'Access-Control-Allow-Origin': '*' 
  });
  
  // 2. Automatically transform arrays into clean object keys
  const formattedQuotes = quotesData.map(item => ({
    text: item[0],
    author: item[1],
    category: item[2]
  }));
  
  // 3. Send all data back to the user
  res.end(JSON.stringify({
    totalQuotes: formattedQuotes.length,
    quotes: formattedQuotes
  }));
};