'use strict';
/* Generates a believable demo mailbox (~180 mails). Tokens {{name}} {{fullname}} {{email}} are filled in at display time. */
(function () {
  const rng = (seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; })(20261211);
  const pick = a => a[Math.floor(rng() * a.length)];
  const int = (a, b) => a + Math.floor(rng() * (b - a + 1));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
  const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const money = (a, b) => '₹' + (int(a, b)).toLocaleString('en-IN');
  const slug = s => s.toLowerCase().replace(/[^a-z]+/g, '.').replace(/^\.|\.$/g, '');

  function pdf(title, lines) {
    const esc = s => s.replace(/[()\\]/g, '\\$&');
    let c = 'BT /F1 18 Tf 60 780 Td (' + esc(title) + ') Tj ET\n';
    lines.forEach((l, i) => { c += 'BT /F1 12 Tf 60 ' + (740 - i * 20) + ' Td (' + esc(l) + ') Tj ET\n'; });
    const objs = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>', '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>', '<< /Length ' + c.length + ' >>\nstream\n' + c + 'endstream', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'];
    let out = '%PDF-1.4\n'; const off = [];
    objs.forEach((o, i) => { off.push(out.length); out += (i + 1) + ' 0 obj\n' + o + '\nendobj\n'; });
    const x = out.length;
    out += 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n' + off.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('') + 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + x + '\n%%EOF';
    const pad = '%' + 'x'.repeat(78) + '\n';
    return new Blob([out, '\n', pad.repeat(int(400, 1800))], { type: 'application/pdf' });
  }
  const attPdf = (name, title, lines) => { const b = pdf(title, lines); return { name, type: 'application/pdf', size: b.size, blob: b }; };

  const FRIENDS = ['Arjun Mehta', 'Priya Sharma', 'Rohan Gupta', 'Sneha Iyer', 'Karan Malhotra', 'Ananya Reddy', 'Vikram Singh', 'Neha Kapoor', 'Aditya Nair', 'Riya Das', 'Siddharth Rao', 'Isha Verma'];
  const FRIEND_MAIL = ['gmail.com', 'gmail.com', 'gmail.com', 'outlook.com', 'yahoo.com'];
  const friendBodies = [
    ['Tomorrow?', 'Are we still on for tomorrow evening? Let me know where you want to meet, I\'m free after 6.'],
    ['Notes from yesterday', 'Hey {{name}},\n\nHere are the notes from yesterday\'s lecture. I missed the last 10 minutes so you might want to double check the part on the second chapter.\n\nCheers'],
    ['Check this out', 'Found this randomly and thought of you. Absolutely hilarious, you\'ll get it in 5 seconds.\n\nAlso are you coming this weekend or not?'],
    ['Weekend plan', 'So here\'s the plan. Meet at 11, grab breakfast, then movie at 1:30. I\'ll book the tickets if you confirm by tonight.\n\nReply fast!'],
    ['Can you share the slides?', 'Bro can you send me the slides from the last class? My laptop crashed and I lost everything. Will owe you one.'],
    ['Birthday party Saturday', 'Hey {{name}}! It\'s my birthday on Saturday and we\'re doing a small get-together at my place around 7. Please come, bring nobody, bring everybody, I don\'t care.'],
    ['Re: Trip plan', 'Okay so I checked the dates and the 14th works for everyone. Should I go ahead and book the tickets? We\'ll split the cost later.'],
    ['Lol did you see this', 'Did you see the group chat? Absolute chaos. Anyway let me know if you\'re free for a call tonight.'],
    ['Need a favour', 'Hey, can I borrow your charger for a couple of days? Mine stopped working. Also, are you going to the library tomorrow?'],
    ['Project meeting', 'Can we meet once before the deadline to finalise the report? I\'ve done my part, just need to merge everything. Tomorrow after class works for me.'],
    ['Photos from last week', 'Finally got around to sorting the photos from last week. Some of them are actually good. I\'ll upload everything to the shared folder tonight.'],
    ['Quick question', 'Do you remember which room the exam is in? I can\'t find the notice anywhere and I don\'t want to be the idiot who shows up at the wrong hall.'],
    ['Game tonight?', 'Are you up for a few matches tonight? Rohan and Karan are in. We\'ll start around 10.'],
    ['Congrats!!', 'Just heard the news, congratulations man! You totally deserved it. Treat is pending obviously.'],
    ['Where are you', 'We\'re at the canteen. Come fast before the samosas run out.'],
    ['Sorry for the late reply', 'Sorry for the late reply, was super busy this week. Yes, I\'m in for the plan. Just tell me the time and place.']
  ];
  const FAMILY = [['Mom', 'mom.family@gmail.com'], ['Dad', 'dad.family@gmail.com'], ['Didi', 'didi.sharma@gmail.com']];
  const familyBodies = [
    ['Dinner on Sunday?', 'Beta,\n\nAre you coming home on Sunday? I am making your favourite. Let me know by tomorrow so I can plan.\n\nLove,'],
    ['Call me when free', 'Call me when you are free. Nothing urgent, just wanted to talk. Eat on time.'],
    ['Wifi bill', 'Please check if the wifi bill was paid this month. The router light is blinking again.'],
    ['Family photo', 'Sending the photo from last Diwali. Everyone looks nice, except your uncle who blinked.'],
    ['Reminder', 'Don\'t forget to carry your documents when you go tomorrow. Keep them in the blue folder.'],
    ['Good news!', 'Your cousin\'s wedding date is fixed. We will all go together. Keep the first week of next month free.']
  ];
  const COLLEGE = [
    ['Placement Cell', 'placements@college.edu', 'Reminder: Resume submission closes Friday', 'Dear student,\n\nThis is a reminder that resume submissions for the upcoming placement drive close this Friday at 5 PM. Please make sure your profile is complete.\n\nRegards,\nPlacement Cell'],
    ['Examination Cell', 'exams@college.edu', 'Mid-semester exam timetable', 'Dear students,\n\nThe timetable for the mid-semester examinations has been published. Please check the notice board and carry your ID card to every exam.\n\nExamination Cell'],
    ['Library Services', 'library@college.edu', 'Book due reminder', 'Dear member,\n\nThe following book is due in 2 days. Please return or renew it to avoid a late fee.\n\nLibrary Services'],
    ['Prof. R. Menon', 'r.menon@college.edu', 'Assignment 3 deadline extended', 'Hello all,\n\nThe deadline for Assignment 3 has been extended to next Monday. No further extensions will be given.\n\nProf. Menon'],
    ['Student Affairs', 'studentaffairs@college.edu', 'Tech fest volunteer registration', 'Registrations are now open for volunteers for this year\'s tech fest. Interested students may reply to this mail with their name and branch.\n\nStudent Affairs Office'],
    ['Hostel Office', 'hostel@college.edu', 'Maintenance notice', 'Water supply will be interrupted on Thursday between 10 AM and 2 PM due to maintenance work. Kindly plan accordingly.'],
    ['Coding Club', 'codingclub@college.edu', 'Weekly contest this Sunday', 'Hey coders! This Sunday we are hosting a 2-hour contest at 8 PM. Problems range from easy to hard, and there are small prizes for the top 3. See you there.']
  ];
  const NEWS = [
    ['CodeDigest Weekly', 'hello@codedigest.dev', ['This week in JavaScript: new proposals, tooling, and one very long thread', 'Rust vs Go: what developers actually pick in 2026', 'Ten small CLI tools you will use every day', 'Why your tests are slow (and how to fix them)', 'The state of web performance, in charts']],
    ['LaunchList', 'daily@launchlist.io', ['Today\'s top launches', 'Five tools that launched this week', 'Makers to follow this month']],
    ['Readwell', 'digest@readwell.com', ['Stories picked for you', 'Your weekly reading list', 'What people are reading about AI this week']],
    ['MoneyMint', 'news@moneymint.in', ['5 habits that quietly grow your savings', 'How to read a mutual fund factsheet', 'Budgeting for students: a simple method']],
    ['TechBrief', 'brief@techbrief.news', ['Morning brief: top tech stories', 'Chips, cloud and the week ahead', 'Startup funding roundup']]
  ];
  const SHOPS = [['Zestify', 'orders@zestify.in', 'food'], ['CartNest', 'orders@cartnest.in', 'shop'], ['RideGo', 'receipts@ridego.app', 'ride']];
  const DISHES = ['Paneer Butter Masala', 'Chicken Biryani', 'Masala Dosa', 'Veg Hakka Noodles', 'Margherita Pizza', 'Chole Bhature', 'Butter Chicken', 'Veg Burger'];
  const ITEMS = ['Wireless Mouse', 'USB-C Cable (2m)', 'Notebook Pack of 5', 'Mechanical Keyboard', 'Phone Stand', 'Water Bottle 1L', 'Laptop Sleeve 15"', 'Desk Lamp'];
  const DEV = [
    ['BuildBot', 'noreply@buildbot.dev', 'Build #{n} failed on main', 'The build for your repository failed.\n\nStep: unit tests\nResult: 2 failed, 148 passed\n\nOpen the pipeline to see the full log.'],
    ['BuildBot', 'noreply@buildbot.dev', 'Build #{n} passed on main', 'All checks passed. Duration: 3m 12s.'],
    ['RepoHub', 'notifications@repohub.dev', 'Pull request #{n} was merged', 'Your pull request was successfully merged into main.\n\nYou are receiving this because you authored the thread.'],
    ['RepoHub', 'notifications@repohub.dev', 'New comment on pull request #{n}', 'Reviewer commented:\n\n"Looks good overall. Could you add a test for the empty-input case before we merge?"\n\nYou are receiving this because you were assigned.'],
    ['DepWatch', 'alerts@depwatch.dev', 'Dependency update available', 'A new minor version is available for 3 of your dependencies. Review and update them when convenient.'],
    ['CloudVault', 'team@cloudvault.io', 'You\'re using 82% of your storage', 'You have used 12.3 GB of your 15 GB. Free up space or upgrade your plan to keep syncing your files.']
  ];
  const SUBS = [
    ['StreamBox', 'hello@streambox.tv', ['New arrivals this week', 'Because you watched a thriller', 'Your watchlist has new episodes']],
    ['MusicWave', 'team@musicwave.fm', ['Your 2026 playlist is ready', 'New releases picked for you', 'Weekly Mix is waiting']],
    ['FitTrack', 'coach@fittrack.app', ['Your weekly activity summary', 'You\'re on a 6-day streak', 'Time for a quick walk?']]
  ];
  const SPAM = [
    ['Lucky Draw Team', 'winner@luckydraw-prizes.xyz', 'Congratulations! You may be a winner', 'Dear user, you have been selected for a special reward. Reply with your details to claim.'],
    ['Cheap Meds', 'sales@pharma-offers.biz', 'Exclusive discount just for you', 'Buy now and save 80%. Limited time offer. Click to unsubscribe from future messages.'],
    ['Jobs Online', 'hr@quick-earn.top', 'Earn from home — no experience needed', 'Work 2 hours a day and earn big. Limited vacancies. Reply YES to join.'],
    ['Crypto Gains', 'info@coin-boost.online', 'Double your money in 7 days', 'Our members are earning daily. Join our private group today.']
  ];

  function fill(from, to, subject, body, ts, extra) {
    return Object.assign({ id: uid(), folder: 'inbox', fromName: from[0], fromEmail: from[1], to: to || '{{email}}', subject, body, ts, unread: false, starred: false, attachments: [] }, extra);
  }
  function generate() {
    const now = Date.now(), H = 3600e3, D = 24 * H, out = [];
    const when = (p = 2.2) => { const days = Math.pow(rng(), p) * 85; return now - days * D - int(0, 14) * H - int(1, 59) * 60e3; };
    const person = n => [n, slug(n) + (int(0, 1) ? int(7, 99) : '') + '@' + pick(FRIEND_MAIL)];
    const sign = n => '\n\n' + n.split(' ')[0];

    const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const usedSubj = new Set();
    const ACT = ['Movie', 'Dinner', 'Gaming session', 'Cricket match', 'Coffee', 'Study session', 'Trek', 'Football', 'Library visit', 'Road trip', 'Badminton', 'Lunch'];
    const DAYS = ['Saturday', 'Sunday', 'Friday night', 'tomorrow', 'this weekend', 'Monday evening', 'Wednesday'];
    const DETAIL = ['Let me know if you\'re in.', 'I\'ll book if you confirm.', 'Rohan and Karan are coming too.', 'We can meet at the usual place.', 'Should be done by 8.', 'Reply fast so I can plan.', 'Bring someone if you want.'];
    const SUBJ = ['DBMS', 'Operating Systems', 'Maths', 'Computer Networks', 'Physics lab', 'Data Structures', 'AI', 'Compiler Design', 'Economics'];
    const LINES = [['Hey', 'Hey, you alive? Haven\'t heard from you in days.'], ['Quick one', 'Do you have the wifi password for the library? Mine isn\'t working.'], ['FYI', 'Heads up, the canteen is closed tomorrow. Plan your lunch accordingly.'], ['Random thought', 'We should really start the project early this time. Last time was a disaster.'], ['lol', 'Just remembered what happened in class yesterday. I can\'t stop laughing.'], ['Update', 'Got the internship confirmation today! Will tell you everything when we meet.'], ['Charger?', 'Have you seen my black charger? I think I left it at your place.'], ['Help', 'My code works on my laptop but fails on the submission portal. Any idea why?'], ['Tomorrow', 'What time are you leaving tomorrow? I can give you a lift if it\'s on my way.'], ['Result', 'Results are out! Check your mail and don\'t panic, it\'s fine.'], ['Notes?', 'Did you take notes in the last lecture? I dozed off in the second half.'], ['Birthday gift', 'What should we get for Rohan\'s birthday? Thinking of splitting the cost between all of us.']];
    const gen = () => {
      for (let t = 0; t < 40; t++) {
        const k = int(0, 3); let s, b;
        if (k === 0) { const a = pick(ACT), d = pick(DAYS); s = a + ' on ' + d + '?'; b = 'Hey {{name}}, are you up for a ' + a.toLowerCase() + ' on ' + d + '? ' + pick(DETAIL); }
        else if (k === 1) { const c = pick(SUBJ); s = pick(['Notes for ' + c, c + ' assignment?', 'Slides for ' + c]); b = pick(['Do you have the ' + c + ' notes? I missed the last class.', 'Which chapters are in the ' + c + ' exam? I\'m totally lost.', 'Can you send me what you have for ' + c + '? I\'ll return the favour.']); }
        else if (k === 2) { const l = pick(LINES); s = l[0]; b = l[1]; }
        else { const c = pick(SUBJ), d = pick(DAYS); s = c + ' submission due ' + d; b = 'Reminder that the ' + c + ' submission is due ' + d + '. Please don\'t leave it for the last minute like always.'; }
        if (!usedSubj.has(s)) { usedSubj.add(s); return [s, b]; }
      }
      return ['Hello', 'Just checking in.' + ' ' + int(1, 99)];
    };
    const pool = shuffle(friendBodies).map(x => { usedSubj.add(x[0]); return x; });
    for (let i = 0; i < 56; i++) { const f = pick(FRIENDS), [s, b] = i < pool.length ? pool[i] : gen(); out.push(fill(person(f), '', s, (b.startsWith('Hey') || b.startsWith('Do ') ? '' : '') + b + sign(f), when(3))); }
    shuffle(familyBodies).forEach(([s, b]) => { const f = pick(FAMILY); out.push(fill(f, '', s, b + '\n' + f[0], when(3), { starred: rng() < .3 })); });
    const TOPIC = ['Machine Learning', 'Cloud Computing', 'Cybersecurity', 'Open Source', 'Startups'];
    shuffle(COLLEGE).forEach(c => out.push(fill([c[0], c[1]], '', c[2], c[3], when())));
    [['Examination Cell', 'exams@college.edu', 'Lab record submission', 'All students are requested to submit their lab records to the department office by Friday. Late submissions will not be accepted.'], ['Department Office', 'dept@college.edu', 'Attendance shortage notice', 'Students with attendance below 75% are requested to meet their class advisor this week.'], ['Student Affairs', 'studentaffairs@college.edu', 'Guest lecture on ' + TOPIC[0], 'A guest lecture on ' + TOPIC[0] + ' will be held in the main auditorium on Thursday at 3 PM. Attendance is encouraged.'], ['Seminar Cell', 'seminars@college.edu', 'Seminar: ' + TOPIC[1], 'Registrations are open for the seminar on ' + TOPIC[1] + '. Seats are limited.'], ['Scholarship Cell', 'scholarship@college.edu', 'Scholarship form reminder', 'This is a reminder that scholarship application forms must be submitted before the deadline. Contact the office for help.']].forEach(c => out.push(fill([c[0], c[1]], '', c[2], 'Dear student,\n\n' + c[3] + '\n\nRegards,\n' + c[0], when())));
    const seen = new Set();
    const intros = ['Here\'s what caught our eye this week.', 'A quick read for your coffee break.', 'We put together a few things we think you\'ll like.', 'This issue is packed, so we\'ll get straight to it.', 'Short on time? Here are the highlights.'];
    for (let i = 0; i < 40 && seen.size < 20; i++) {
      const n = pick(NEWS), subj = pick(n[2]); if (seen.has(subj)) continue; seen.add(subj);
      out.push(fill([n[0], n[1]], '', subj, intros[int(0, intros.length - 1)] + '\n\n' + subj + '\n\nRead the full story in the app or on our site.\n\n—\nYou are receiving this because you subscribed to ' + n[0] + '. Unsubscribe anytime.', when(1.4)));
    }
    const usedItems = new Set();
    for (let i = 0; i < 26; i++) {
      const sh = pick(SHOPS), no = int(100000, 999999), ts = when();
      let s, b, extra = {};
      if (sh[2] === 'food') { const d = pick(DISHES), a = int(180, 640); s = 'Your order #' + no + ' has been delivered'; b = 'Hi {{name}},\n\nThanks for ordering! Your order was delivered.\n\n1 x ' + d + '\nTotal paid: ₹' + a + '\n\nRate your experience to help us improve.'; }
      else if (sh[2] === 'shop') { const it = pick(ITEMS), a = int(299, 3499); s = usedItems.has(it) ? 'Your order #' + no + ' has shipped' : 'Your order for ' + it + ' has shipped'; usedItems.add(it); b = 'Hi {{name}},\n\nGood news! Your order #' + no + ' (' + it + ') is on its way and should arrive in 2-3 days.\n\nOrder total: ₹' + a.toLocaleString('en-IN'); if (rng() < .35) extra.attachments = [attPdf('Invoice_' + no + '.pdf', 'Invoice #' + no, ['CartNest Retail Pvt Ltd', 'Item: ' + it, 'Amount: Rs ' + a, 'Payment: Prepaid', 'Thank you for shopping with us.'])]; }
      else { const a = int(60, 480); s = 'Your ride receipt - ₹' + a; b = 'Thanks for riding with RideGo, {{name}}.\n\nTotal: ₹' + a + '\nPayment: Cash\nDistance: ' + (int(20, 140) / 10).toFixed(1) + ' km'; }
      out.push(fill([sh[0], sh[1]], '', s, b, ts, extra));
    }
    const usedDev = new Set();
    for (let i = 0; i < 18; i++) { const d = pick(DEV); if (d[2].indexOf('{n}') < 0) { if (usedDev.has(d[2])) continue; usedDev.add(d[2]); } out.push(fill([d[0], d[1]], '', d[2].replace('{n}', int(12, 480)), d[3], when())); }
    const seenS = new Set();
    for (let i = 0; i < 40 && seenS.size < 9; i++) { const s = pick(SUBS), subj = pick(s[2]); if (seenS.has(subj)) continue; seenS.add(subj); out.push(fill([s[0], s[1]], '', subj, 'Hi {{name}},\n\n' + subj + '. Open the app to find out more.\n\n—\nThe ' + s[0] + ' team', when(1.5))); }
    // travel with PDF tickets
    const city = ['Bengaluru', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Jaipur'];
    for (let i = 0; i < 3; i++) {
      const a = pick(city); let b2 = pick(city); if (b2 === a) b2 = 'Goa'; const pnr = 'PN' + int(10000, 99999) + 'X', ts = when();
      out.push(fill(['FlyEasy', 'bookings@flyeasy.in'], '', 'Booking confirmed: ' + a + ' to ' + b2 + ' (PNR ' + pnr + ')', 'Hi {{name}},\n\nYour booking is confirmed.\n\nRoute: ' + a + ' to ' + b2 + '\nPNR: ' + pnr + '\nPassenger: {{fullname}}\n\nYour e-ticket is attached. Have a safe journey!', ts, { attachments: [attPdf('E-Ticket_' + pnr + '.pdf', 'E-Ticket ' + pnr, ['FlyEasy Airways', 'Passenger: see booking', a + ' -> ' + b2, 'PNR: ' + pnr, 'Please carry a valid photo ID.'])] }));
    }
    // sent mail
    const sentQ = shuffle(friendBodies);
    for (let i = 0; i < 16; i++) { const f = pick(FRIENDS), r = ['Sure, sounds good!', 'Yes I\'m in. Send me the details.', 'Thanks, got it!', 'Will do. Give me a day.', 'Haha okay, see you there.', 'Can we do 7 instead of 6?'], q = sentQ[i]; const sts = when(), ots = new Date(sts - int(1, 20) * H), fe = person(f)[1];
      const hm = d => { let h = d.getHours(), ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return h + ':' + String(d.getMinutes()).padStart(2, '0') + ' ' + ap; };
      const DAYN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const q2 = '\n\nOn ' + DAYN[ots.getDay()] + ', ' + MN[ots.getMonth()] + ' ' + ots.getDate() + ', ' + ots.getFullYear() + ' at ' + hm(ots) + ' ' + f + ' <' + fe + '> wrote:\n> ' + q[1].replace(/\n/g, '\n> ');
      out.push(fill(['{{fullname}}', '{{email}}'], fe, 'Re: ' + q[0], pick(r) + '\n\n{{name}}' + q2, sts, { folder: 'sent' })); }
    shuffle(SPAM).forEach(s => { out.push(fill([s[0], s[1]], '', s[2], s[3], when(), { folder: 'spam', unread: rng() < .5 })); });
    for (let i = 0; i < 3; i++) { const n = pick(NEWS); out.push(fill([n[0], n[1]], '', pick(n[2]), 'Old issue. Nothing to see here.', when(), { folder: 'trash' })); }
    const PROMO = [
      ['CartNest', 'offers@cartnest.in', 'Weekend sale: up to 60% off', 'Big savings on electronics, fashion and home. Sale ends Sunday midnight.'],
      ['Zestify', 'offers@zestify.in', '40% off your next order', 'Use code TASTY40 on your next order. Valid for 3 days on orders above ₹199.'],
      ['FlyEasy', 'deals@flyeasy.in', 'Fares from ₹2,499 - book now', 'Limited-period fares on popular routes. Book before seats run out.'],
      ['StreamBox', 'offers@streambox.tv', 'Get 2 months free', 'Upgrade your plan today and enjoy two months free. Offer valid for new upgrades only.'],
      ['CartNest', 'offers@cartnest.in', 'Back to campus essentials', 'Bags, stationery and gadgets at student-friendly prices. Shop now and save more.'],
      ['MoneyMint', 'offers@moneymint.in', 'Start a SIP with just ₹500', 'Small steps, big future. Start investing today. Mutual fund investments are subject to market risks.'],
      ['RideGo', 'promo@ridego.app', 'Your next 3 rides are 25% off', 'Use code RIDE25 in the app. Valid for 7 days.'],
      ['MusicWave', 'offers@musicwave.fm', 'Student plan: half price', 'Verify your student status and enjoy music at half the price.'],
      ['Zestify', 'offers@zestify.in', 'Free delivery all week', 'No delivery fee on orders above ₹149 until Sunday. Hungry yet?'],
      ['CartNest', 'offers@cartnest.in', 'Your wishlist item is on sale', 'An item you saved just dropped in price. Grab it before it\'s gone.'],
      ['FitTrack', 'offers@fittrack.app', 'Try Premium free for 14 days', 'Unlock detailed insights and custom workout plans. Cancel anytime.'],
      ['FlyEasy', 'deals@flyeasy.in', 'Weekend getaway deals', 'Escape the routine. Flights and hotels, bundled at special prices.']
    ];
    PROMO.forEach(p => out.push(fill([p[0], p[1]], '', p[2], 'Hi {{name}},\n\n' + p[3] + '\n\n—\nUnsubscribe from promotional emails', when(1.3), { cat: 'promotions' })));
    const SOCIAL = [
      ['Connectly', 'notify@connectly.app', 'Riya Das wants to connect with you', 'Riya Das sent you a connection request. Accept or ignore from the app.'],
      ['Connectly', 'notify@connectly.app', 'You appeared in 12 searches this week', 'People are finding your profile. See who\'s been looking.'],
      ['Connectly', 'notify@connectly.app', 'Karan Malhotra commented on your post', '"This is actually really good, nice work!" - Karan Malhotra'],
      ['SnapPic', 'no-reply@snappic.social', 'Ananya Reddy tagged you in a photo', 'Ananya Reddy tagged you in a new photo. Open the app to view it.'],
      ['SnapPic', 'no-reply@snappic.social', 'You have 8 new followers', 'Your account is growing. See who started following you this week.'],
      ['Connectly', 'notify@connectly.app', 'Sneha Iyer endorsed you for Problem Solving', 'Sneha Iyer endorsed one of your skills.'],
      ['SnapPic', 'no-reply@snappic.social', 'Aditya Nair liked your story', 'Aditya Nair and 5 others liked your story.'],
      ['Connectly', 'notify@connectly.app', 'Your weekly network update', 'See what your connections have been up to this week.'],
      ['PlayHub', 'team@playhub.gg', 'Vikram Singh invited you to a match', 'Vikram Singh invited you to join a game tonight at 10 PM.'],
      ['Connectly', 'notify@connectly.app', '3 new jobs match your profile', 'Frontend Developer Intern, Software Engineer Intern and 1 more are waiting for you.']
    ];
    SOCIAL.forEach(p => out.push(fill([p[0], p[1]], '', p[2], 'Hi {{name}},\n\n' + p[3], when(1.8), { cat: 'social' })));
    out.push(fill(['{{fullname}}', '{{email}}'], 'priya.sharma@gmail.com', 'Trip plan', 'Hey, I was thinking we could', Date.now() - 2 * H, { folder: 'drafts' }));

    const CATOF = { 'CodeDigest Weekly': 'updates', 'LaunchList': 'promotions', 'Readwell': 'updates', 'MoneyMint': 'promotions', 'TechBrief': 'updates', 'StreamBox': 'promotions', 'MusicWave': 'promotions', 'FitTrack': 'promotions', 'Zestify': 'updates', 'CartNest': 'updates', 'RideGo': 'updates', 'BuildBot': 'updates', 'RepoHub': 'updates', 'DepWatch': 'updates', 'CloudVault': 'updates', 'FlyEasy': 'updates' };
    out.forEach(m => { if (m.folder === 'inbox' && !m.cat) m.cat = CATOF[m.fromName] || 'primary'; });
    out.sort((a, b) => b.ts - a.ts);
    // unread state: most recent inbox mails unread, plus a few older ones
    let k = 0;
    let pi = 0;
    out.filter(m => m.folder === 'inbox').forEach((m, i) => { m.unread = (m.cat === 'primary' ? (pi++ < 4 || rng() < .05) : m.cat === 'promotions' ? rng() < .25 : m.cat === 'social' ? rng() < .3 : rng() < .08) || i < 2; if (m.fromName === 'Mom' || m.fromName === 'Didi' || m.fromName === 'Dad') m.starred = m.starred || rng() < .4; else if (rng() < .05) m.starred = true; });
    // keep timestamps in the past and not identical
    out.forEach(m => { if (m.ts > Date.now() - 60e3) m.ts = Date.now() - 60e3 - int(1, 99) * 1000; });
    return out;
  }
  window.genMails = generate;
})();
