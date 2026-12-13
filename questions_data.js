const QUESTIONS = [
  {
    "id": 1,
    "sentence": "She ______ (pass) all her exams.",
    "verb": "pass",
    "answer": "has passed",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Cô ấy đã vượt qua tất cả các kỳ thi của mình."
  },
  {
    "id": 2,
    "sentence": "She ______ (make) a final decision by tomorrow morning.",
    "verb": "make",
    "answer": "will have made",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "tomorrow",
      "by"
    ],
    "vi": "Cô ấy sẽ đưa ra quyết định cuối cùng vào sáng mai."
  },
  {
    "id": 3,
    "sentence": "He always ______ (arrive) early for meetings.",
    "verb": "arrive",
    "answer": "arrives",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "always"
    ],
    "vi": "Anh ấy luôn đến sớm trong các cuộc họp."
  },
  {
    "id": 4,
    "sentence": "We ______ (invite) everyone on the list by tomorrow.",
    "verb": "invite",
    "answer": "will have invited",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "tomorrow",
      "every",
      "ever",
      "by"
    ],
    "vi": "Đến ngày mai, chúng tôi sẽ đã mời tất cả mọi người trong danh sách."
  },
  {
    "id": 5,
    "sentence": "I ______ already ______ (finish) my homework when she arrived.",
    "verb": "finish",
    "answer": "had, finished",
    "blanks": 2,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "already",
      "when"
    ],
    "vi": "Tôi đã hoàn thành bài tập về nhà khi cô ấy đến."
  },
  {
    "id": 6,
    "sentence": "We ______ (enjoy) the concert when it started to rain.",
    "verb": "enjoy",
    "answer": "were enjoying",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Chúng tôi đang thưởng thức buổi hòa nhạc thì trời bắt đầu mưa."
  },
  {
    "id": 7,
    "sentence": "She ______ (help) her parents with the family business this time next year.",
    "verb": "help",
    "answer": "will be helping",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "this time next year"
    ],
    "vi": "Cô ấy sẽ đang giúp bố mẹ với công việc kinh doanh gia đình vào giờ này năm sau."
  },
  {
    "id": 8,
    "sentence": "She ______ (stand) the test of time by then.",
    "verb": "stand",
    "answer": "will have stood",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "Đến lúc đó, cô ấy sẽ chứng tỏ được giá trị bền vững của mình qua thử thách thời gian."
  },
  {
    "id": 9,
    "sentence": "He ______ (wait) for over an hour by the time the bus comes.",
    "verb": "wait",
    "answer": "will have been waiting",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "for over an hour",
      "by the time"
    ],
    "vi": "Khi xe buýt đến, anh ấy sẽ đã chờ đợi được hơn một tiếng đồng hồ."
  },
  {
    "id": 10,
    "sentence": "We ______ (speak) about this issue many times before.",
    "verb": "speak",
    "answer": "had spoken",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Chúng tôi đã từng thảo luận về vấn đề này nhiều lần trước đây."
  },
  {
    "id": 11,
    "sentence": "He ______ (drive) to the airport at 6 a.m.",
    "verb": "drive",
    "answer": "will be driving",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "Anh ấy sẽ lái xe đến sân bay vào lúc 6 giờ sáng."
  },
  {
    "id": 12,
    "sentence": "I ______ (prefer) tea to coffee.",
    "verb": "prefer",
    "answer": "prefer",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Tôi thích trà hơn cà phê."
  },
  {
    "id": 13,
    "sentence": "We ______ (not watch) horror films.",
    "verb": "not watch",
    "answer": "do not watch / don't watch",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Chúng tôi không xem phim kinh dị."
  },
  {
    "id": 14,
    "sentence": "We ______ (talk) about the future during dinner.",
    "verb": "talk",
    "answer": "will be talking",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "Chúng ta sẽ trò chuyện về tương lai trong bữa tối."
  },
  {
    "id": 15,
    "sentence": "I ______ (clean) the kitchen, so it looks better now.",
    "verb": "clean",
    "answer": "have cleaned",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "now"
    ],
    "vi": "Tôi đã dọn dẹp nhà bếp, nên giờ trông nó đã đẹp hơn rồi."
  },
  {
    "id": 16,
    "sentence": "I ______ (listen) to music while jogging.",
    "verb": "listen",
    "answer": "will be listening",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "while"
    ],
    "vi": "Tôi sẽ nghe nhạc trong khi chạy bộ."
  },
  {
    "id": 17,
    "sentence": "They ______ (build) the new bridge throughout next year.",
    "verb": "build",
    "answer": "will be building",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "throughout",
      "next"
    ],
    "vi": "Họ sẽ xây dựng cây cầu mới trong suốt năm tới."
  },
  {
    "id": 18,
    "sentence": "She ______ (speak) on the phone when I walked in.",
    "verb": "speak",
    "answer": "was speaking",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Cô ấy đang nói chuyện điện thoại khi tôi bước vào."
  },
  {
    "id": 19,
    "sentence": "She ______ (watch) TV after dinner.",
    "verb": "watch",
    "answer": "watches",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "after"
    ],
    "vi": "Cô ấy xem TV sau bữa tối."
  },
  {
    "id": 20,
    "sentence": "They ______ (swim) in the pool at that moment.",
    "verb": "swim",
    "answer": "were swimming",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "at that moment"
    ],
    "vi": "Họ đang bơi trong hồ bơi vào thời điểm đó."
  },
  {
    "id": 21,
    "sentence": "We ______ (eat) pizza for dinner last night.",
    "verb": "eat",
    "answer": "ate",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last night"
    ],
    "vi": "Chúng tôi đã ăn pizza vào bữa tối hôm qua."
  },
  {
    "id": 22,
    "sentence": "They ______ (build) the bridge for over a year when it was completed.",
    "verb": "build",
    "answer": "had been building",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for over",
      "when"
    ],
    "vi": "Họ đã xây dựng cây cầu đó được hơn một năm thì nó hoàn thành."
  },
  {
    "id": 23,
    "sentence": "They ______ (not agree) with that proposal at tomorrow's meeting.",
    "verb": "not agree",
    "answer": "will not agree / won't agree",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "tomorrow"
    ],
    "vi": "Họ sẽ không đồng ý đưa ra đề tài tại cuộc thi ngày mai."
  },
  {
    "id": 24,
    "sentence": "I ______ (feel) unwell all morning yesterday so I stayed at home.",
    "verb": "feel",
    "answer": "was feeling",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "all morning yesterday"
    ],
    "vi": "Tôi đã cảm thấy không khỏe suốt buổi sáng hôm qua nên đã ở nhà."
  },
  {
    "id": 25,
    "sentence": "We ______ (live) here for ten years by next June.",
    "verb": "live",
    "answer": "will have lived",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by",
      "next"
    ],
    "vi": "Đến tháng Sáu tới, chúng tôi sẽ sống ở đây được mười năm."
  },
  {
    "id": 26,
    "sentence": "He ______ (not pay) attention during the meeting.",
    "verb": "not pay",
    "answer": "was not paying / wasn't paying",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "Anh ấy đã không chú ý trong suốt cuộc họp."
  },
  {
    "id": 27,
    "sentence": "We ______ (wait) here for over an hour.",
    "verb": "wait",
    "answer": "have been waiting",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Chúng tôi đã đợi ở đây hơn một tiếng đồng hồ rồi."
  },
  {
    "id": 28,
    "sentence": "He ______ (wait) for us at the station.",
    "verb": "wait",
    "answer": "will be waiting",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "Anh ấy sẽ đợi chúng ta ở nhà ga."
  },
  {
    "id": 29,
    "sentence": "They ______ (complain) about the noise for days.",
    "verb": "complain",
    "answer": "have been complaining",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Họ đã phàn nàn về tiếng ồn suốt mấy ngày nay."
  },
  {
    "id": 30,
    "sentence": "He ______ (wait) for the results of the interview.",
    "verb": "wait",
    "answer": "was waiting",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "Anh ấy đang chờ kết quả của buổi phỏng vấn."
  },
  {
    "id": 31,
    "sentence": "He ______ (take) three exams this week.",
    "verb": "take",
    "answer": "has taken",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Anh ấy đã làm ba bài kiểm tra trong tuần này."
  },
  {
    "id": 32,
    "sentence": "He ______ (look) for a better job for months by then.",
    "verb": "look",
    "answer": "will have been looking",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by then"
    ],
    "vi": "Đến lúc đó, anh ấy sẽ đã tìm kiếm một công việc tốt hơn được nhiều tháng rồi."
  },
  {
    "id": 33,
    "sentence": "I ______ (not finish) the report by then.",
    "verb": "not finish",
    "answer": "will not have finished / won't have finished",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by then"
    ],
    "vi": "Tôi sẽ chưa hoàn thành báo cáo vào thời điểm đó."
  },
  {
    "id": 34,
    "sentence": "I ______ (listen) to this podcast series for months by the final episode.",
    "verb": "listen",
    "answer": "will have been listening",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "Đến tập cuối cùng, tôi sẽ đã nghe loạt podcast này được nhiều tháng rồi."
  },
  {
    "id": 35,
    "sentence": "They ______ (dance) when the music stopped.",
    "verb": "dance",
    "answer": "were dancing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Họ đang khiêu vũ thì âm nhạc dừng lại."
  },
  {
    "id": 36,
    "sentence": "We ______ (invite) all our friends to the celebration next Saturday.",
    "verb": "invite",
    "answer": "will invite",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next Saturday"
    ],
    "vi": "Chúng tôi sẽ mời tất cả bạn bè đến buổi kỷ niệm vào thứ Bảy tuần tới."
  },
  {
    "id": 37,
    "sentence": "They ______ (sell) over a million products by the end of the year.",
    "verb": "sell",
    "answer": "will have sold",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "Họ sẽ bán được hơn một triệu sản phẩm vào cuối năm nay."
  },
  {
    "id": 38,
    "sentence": "She ______ (make) a delicious cake for the party.",
    "verb": "make",
    "answer": "made",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Cô ấy đã làm một chiếc bánh ngon tuyệt cho bữa tiệc."
  },
  {
    "id": 39,
    "sentence": "I ______ (wait) for the bus at the moment.",
    "verb": "wait",
    "answer": "am waiting",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "at the moment"
    ],
    "vi": "Tôi đang đợi xe buýt vào lúc này."
  },
  {
    "id": 40,
    "sentence": "We ______ (live) in that city for ten years before we moved.",
    "verb": "live",
    "answer": "had been living",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "Chúng tôi đã sống ở thành phố đó được mười năm trước khi chuyển đi."
  },
  {
    "id": 41,
    "sentence": "I ______ (think) about this decision carefully.",
    "verb": "think",
    "answer": "have been thinking",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Tôi đã suy nghĩ kỹ lưỡng về quyết định này."
  },
  {
    "id": 42,
    "sentence": "We ______ (discuss) the problem when the boss arrived.",
    "verb": "discuss",
    "answer": "were discussing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Chúng tôi đang thảo luận về vấn đề đó thì sếp đến."
  },
  {
    "id": 43,
    "sentence": "I ______ (feel) much better today.",
    "verb": "feel",
    "answer": "am feeling",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Hôm nay tôi cảm thấy khỏe hơn nhiều."
  },
  {
    "id": 44,
    "sentence": "I ______ (use) this computer since 2020.",
    "verb": "use",
    "answer": "have been using",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since"
    ],
    "vi": "Tôi đã sử dụng chiếc máy tính này từ năm 2020."
  },
  {
    "id": 45,
    "sentence": "He ______ (exercise) at the gym three times a week.",
    "verb": "exercise",
    "answer": "exercises",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Anh ấy tập thể dục tại phòng gym ba lần một tuần."
  },
  {
    "id": 46,
    "sentence": "She ______ (grow) a lot of vegetables in her garden.",
    "verb": "grow",
    "answer": "has grown",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Cô ấy đã trồng rất nhiều rau trong vườn của mình."
  },
  {
    "id": 47,
    "sentence": "The company ______ (produce) electronic devices.",
    "verb": "produce",
    "answer": "produces",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Công ty sản xuất các thiết bị điện tử."
  },
  {
    "id": 48,
    "sentence": "We ______ (decide) later after we have reviewed all the options.",
    "verb": "decide",
    "answer": "will decide",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "later"
    ],
    "vi": "Chúng tôi sẽ quyết định sau khi đã xem xét tất cả các lựa chọn."
  },
  {
    "id": 49,
    "sentence": "I ______ (not understand) the question in the exam.",
    "verb": "not understand",
    "answer": "did not understand / didn't understand",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Tôi đã không hiểu câu hỏi trong bài thi."
  },
  {
    "id": 50,
    "sentence": "She ______ (change) her career path by the age of thirty.",
    "verb": "change",
    "answer": "will have changed",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "Cô ấy sẽ thay đổi con đường sự nghiệp của mình trước năm ba mươi tuổi."
  },
  {
    "id": 51,
    "sentence": "My mother ______ (bake) a cake for my birthday.",
    "verb": "bake",
    "answer": "is baking",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Mẹ tôi đang nướng một chiếc bánh cho ngày sinh nhật của tôi."
  },
  {
    "id": 52,
    "sentence": "She ______ (cry) when I found her.",
    "verb": "cry",
    "answer": "was crying",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Cô ấy đang khóc khi tôi tìm thấy cô ấy."
  },
  {
    "id": 53,
    "sentence": "I ______ (find) my missing wallet.",
    "verb": "find",
    "answer": "have found",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Tôi đã tìm thấy chiếc ví bị mất của mình."
  },
  {
    "id": 54,
    "sentence": "They ______ (buy) a new car by next summer.",
    "verb": "buy",
    "answer": "will have bought",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by",
      "next"
    ],
    "vi": "Họ sẽ mua một chiếc xe hơi mới vào mùa hè tới."
  },
  {
    "id": 55,
    "sentence": "I ______ (use) that computer for years before it broke.",
    "verb": "use",
    "answer": "had been using",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "Tôi đã sử dụng chiếc máy tính đó suốt nhiều năm trước khi nó bị hỏng."
  },
  {
    "id": 56,
    "sentence": "She ______ (tell) me the truth.",
    "verb": "tell",
    "answer": "has told",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Cô ấy đã nói với tôi sự thật."
  },
  {
    "id": 57,
    "sentence": "He ______ (study) medicine for the next six years.",
    "verb": "study",
    "answer": "will be studying",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next six years"
    ],
    "vi": "Anh ấy sẽ học ngành y trong sáu năm tới."
  },
  {
    "id": 58,
    "sentence": "I ______ (break) my phone screen.",
    "verb": "break",
    "answer": "have broken",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Tôi đã làm vỡ màn hình điện thoại của mình."
  },
  {
    "id": 59,
    "sentence": "Students ______ (wear) uniforms at this school.",
    "verb": "wear",
    "answer": "wear",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Học sinh mặc đồng phục tại ngôi trường này."
  },
  {
    "id": 60,
    "sentence": "They ______ (visit) their grandparents last weekend.",
    "verb": "visit",
    "answer": "visited",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last"
    ],
    "vi": "Họ đã đến thăm ông bà vào cuối tuần trước."
  },
  {
    "id": 61,
    "sentence": "Why ______ you ______ (laugh)?",
    "verb": "laugh",
    "answer": "are, laughing",
    "blanks": 2,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Sao bạn lại cười thế?"
  },
  {
    "id": 62,
    "sentence": "He ______ (take) all the necessary courses by graduation.",
    "verb": "take",
    "answer": "will have taken",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "Anh ấy sẽ hoàn thành tất cả các khóa học cần thiết trước khi tốt nghiệp."
  },
  {
    "id": 63,
    "sentence": "They ______ (discuss) all the options before the vote.",
    "verb": "discuss",
    "answer": "will have discussed",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "before"
    ],
    "vi": "Họ sẽ thảo luận về tất cả các phương án trước khi cuộc bỏ phiếu diễn ra."
  },
  {
    "id": 64,
    "sentence": "My parents ______ (live) in Hanoi.",
    "verb": "live",
    "answer": "live",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Cha mẹ tôi sống ở Hà Nội."
  },
  {
    "id": 65,
    "sentence": "They ______ (train) hard for the marathon for six months.",
    "verb": "train",
    "answer": "had been training",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for six months"
    ],
    "vi": "Họ đã tập luyện chăm chỉ cho cuộc chạy marathon suốt sáu tháng."
  },
  {
    "id": 66,
    "sentence": "It ______ (snow) a lot in this region in winter.",
    "verb": "snow",
    "answer": "snows",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "now"
    ],
    "vi": "Vào mùa đông, khu vực này có tuyết rơi rất nhiều."
  },
  {
    "id": 67,
    "sentence": "The bus ______ (stop) at this station.",
    "verb": "stop",
    "answer": "stops",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Xe buýt dừng tại trạm này."
  },
  {
    "id": 68,
    "sentence": "We ______ (know) each other for years before we became partners.",
    "verb": "know",
    "answer": "had known",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Chúng tôi đã quen biết nhau nhiều năm trước khi trở thành đối tác."
  },
  {
    "id": 69,
    "sentence": "We ______ (enjoy) our holiday by this time next week.",
    "verb": "enjoy",
    "answer": "will be enjoying",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "by",
      "next",
      "this time"
    ],
    "vi": "Vào thời điểm này tuần tới, chúng tôi sẽ đang tận hưởng kỳ nghỉ của mình."
  },
  {
    "id": 70,
    "sentence": "I ______ (try) to call you since yesterday.",
    "verb": "try",
    "answer": "have been trying",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since yesterday"
    ],
    "vi": "Tôi đã cố gắng gọi cho bạn từ hôm qua đến giờ."
  },
  {
    "id": 71,
    "sentence": "She ______ (write) a letter of recommendation.",
    "verb": "write",
    "answer": "will write",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Cô ấy sẽ viết một lá thư giới thiệu."
  },
  {
    "id": 72,
    "sentence": "They ______ (build) the new hospital by 2028.",
    "verb": "build",
    "answer": "will have built",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "Họ sẽ xây xong bệnh viện mới vào năm 2028."
  },
  {
    "id": 73,
    "sentence": "I ______ (teach) at this school for fifteen years by next June.",
    "verb": "teach",
    "answer": "will have been teaching",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by next June"
    ],
    "vi": "Đến tháng Sáu năm tới, tôi sẽ giảng dạy tại ngôi trường này được mười lăm năm."
  },
  {
    "id": 74,
    "sentence": "She ______ (fly) to Paris last month.",
    "verb": "fly",
    "answer": "flew",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last"
    ],
    "vi": "Cô ấy đã bay đến Paris vào tháng trước."
  },
  {
    "id": 75,
    "sentence": "We ______ (travel) around Vietnam for a month.",
    "verb": "travel",
    "answer": "have been travelling",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for a month"
    ],
    "vi": "Chúng tôi đã đi du lịch khắp Việt Nam được một tháng rồi."
  },
  {
    "id": 76,
    "sentence": "We ______ (know) each other since 2020.",
    "verb": "know",
    "answer": "have known",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "now",
      "since"
    ],
    "vi": "Chúng tôi đã quen biết nhau từ năm 2020."
  },
  {
    "id": 77,
    "sentence": "We ______ (not watch) TV right now.",
    "verb": "not watch",
    "answer": "are not watching / aren't watching",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "now",
      "right now"
    ],
    "vi": "Chúng tôi hiện không xem tivi."
  },
  {
    "id": 78,
    "sentence": "They ______ (prepare) for the presentation all day.",
    "verb": "prepare",
    "answer": "will be preparing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "all day"
    ],
    "vi": "Họ sẽ chuẩn bị cho bài thuyết trình suốt cả ngày."
  },
  {
    "id": 79,
    "sentence": "I ______ (feel) tired lately.",
    "verb": "feel",
    "answer": "have been feeling",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "lately"
    ],
    "vi": "Dạo gần đây tôi cảm thấy mệt mỏi."
  },
  {
    "id": 80,
    "sentence": "I ______ (take) a taxi to the airport tomorrow morning.",
    "verb": "take",
    "answer": "will take",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "tomorrow morning"
    ],
    "vi": "Tôi sẽ bắt taxi đến sân bay vào sáng mai."
  },
  {
    "id": 81,
    "sentence": "She ______ (work) late tonight.",
    "verb": "work",
    "answer": "will be working",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "Cô ấy sẽ làm việc muộn vào tối nay."
  },
  {
    "id": 82,
    "sentence": "We ______ (plan) our holiday when we got the news.",
    "verb": "plan",
    "answer": "were planning",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Chúng tôi đang lên kế hoạch cho kỳ nghỉ của mình thì nhận được tin đó."
  },
  {
    "id": 83,
    "sentence": "We ______ (stay) at a hotel near the beach.",
    "verb": "stay",
    "answer": "will be staying",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "Chúng tôi sẽ lưu trú tại một khách sạn gần bãi biển."
  },
  {
    "id": 84,
    "sentence": "She ______ (leave) before I got there.",
    "verb": "leave",
    "answer": "had left",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Cô ấy đã rời đi trước khi tôi đến đó."
  },
  {
    "id": 85,
    "sentence": "We ______ (watch) the match together tomorrow evening.",
    "verb": "watch",
    "answer": "will be watching",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "tomorrow"
    ],
    "vi": "Chúng ta sẽ cùng xem trận đấu vào tối mai."
  },
  {
    "id": 86,
    "sentence": "I ______ (dream) about flying when the alarm woke me up.",
    "verb": "dream",
    "answer": "was dreaming",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Tôi đang mơ về việc bay lượn thì tiếng chuông báo thức đánh thức tôi dậy."
  },
  {
    "id": 87,
    "sentence": "They ______ (argue) about something important.",
    "verb": "argue",
    "answer": "were arguing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "Họ đang tranh cãi về một vấn đề quan trọng."
  },
  {
    "id": 88,
    "sentence": "We ______ (discuss) the proposal during the meeting.",
    "verb": "discuss",
    "answer": "will be discussing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "Chúng ta sẽ thảo luận về đề xuất trong cuộc họp."
  },
  {
    "id": 89,
    "sentence": "It ______ (rain) for two hours when we left the house.",
    "verb": "rain",
    "answer": "had been raining",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "when"
    ],
    "vi": "Trời đã mưa được hai tiếng đồng hồ khi chúng tôi rời khỏi nhà."
  },
  {
    "id": 90,
    "sentence": "She ______ (finish) the project by Friday.",
    "verb": "finish",
    "answer": "will have finished",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "Cô ấy sẽ hoàn thành dự án trước thứ Sáu."
  },
  {
    "id": 91,
    "sentence": "She ______ (study) English for ten years by the time she graduates.",
    "verb": "study",
    "answer": "will have been studying",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time"
    ],
    "vi": "Đến thời điểm tốt nghiệp, cô ấy sẽ học tiếng Anh được mười năm."
  },
  {
    "id": 92,
    "sentence": "We ______ (decide) to cancel the trip before the news came.",
    "verb": "decide",
    "answer": "had decided",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Chúng tôi đã quyết định hủy chuyến đi trước khi tin tức truyền đến."
  },
  {
    "id": 93,
    "sentence": "It ______ (rain) since this morning.",
    "verb": "rain",
    "answer": "has been raining",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since"
    ],
    "vi": "Trời đã mưa từ sáng nay."
  },
  {
    "id": 94,
    "sentence": "He ______ (travel) to many countries.",
    "verb": "travel",
    "answer": "has travelled / has traveled",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Anh ấy đã đi du lịch đến nhiều quốc gia."
  },
  {
    "id": 95,
    "sentence": "He ______ (fix) the computer for you.",
    "verb": "fix",
    "answer": "will fix",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Anh ấy sẽ sửa máy tính cho bạn."
  },
  {
    "id": 96,
    "sentence": "They ______ (stand) in support of the cause for years by the victory.",
    "verb": "stand",
    "answer": "will have been standing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "Đến thời điểm giành chiến thắng, họ đã đứng ra ủng hộ sự nghiệp này suốt nhiều năm rồi."
  },
  {
    "id": 97,
    "sentence": "My father usually ______ (drink) coffee in the morning.",
    "verb": "drink",
    "answer": "drinks",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "usually"
    ],
    "vi": "Cha tôi thường uống cà phê vào buổi sáng."
  },
  {
    "id": 98,
    "sentence": "They ______ (arrive) at 6 p.m. tomorrow according to the schedule.",
    "verb": "arrive",
    "answer": "will arrive",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "tomorrow"
    ],
    "vi": "Họ sẽ đến lúc 6 giờ tối ngày mai theo lịch trình."
  },
  {
    "id": 99,
    "sentence": "We ______ (complete) the project before the deadline.",
    "verb": "complete",
    "answer": "had completed",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Chúng tôi đã hoàn thành dự án trước thời hạn."
  },
  {
    "id": 100,
    "sentence": "My mother ______ (cook) dinner every evening.",
    "verb": "cook",
    "answer": "cooks",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "every",
      "ever"
    ],
    "vi": "Mẹ tôi nấu bữa tối vào mỗi buổi tối."
  },
  {
    "id": 101,
    "sentence": "They ______ (cross) the border at midnight.",
    "verb": "cross",
    "answer": "will be crossing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "Họ sẽ vượt biên giới vào lúc nửa đêm."
  },
  {
    "id": 102,
    "sentence": "They ______ (play) together as a band for a decade by the reunion.",
    "verb": "play",
    "answer": "will have been playing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "Đến thời điểm tái hợp, họ sẽ đã chơi cùng nhau trong một ban nhạc được một thập kỷ."
  },
  {
    "id": 103,
    "sentence": "She ______ (not drive) a car.",
    "verb": "not drive",
    "answer": "does not drive / doesn't drive",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Cô ấy không lái ô tô."
  },
  {
    "id": 104,
    "sentence": "We ______ (support) you no matter what.",
    "verb": "support",
    "answer": "will support",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Chúng tôi sẽ ủng hộ bạn dù có chuyện gì xảy ra đi nữa."
  },
  {
    "id": 105,
    "sentence": "We ______ (begin) the project in January.",
    "verb": "begin",
    "answer": "began",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Chúng tôi đã bắt đầu dự án vào tháng Một."
  },
  {
    "id": 106,
    "sentence": "I ______ (try) to finish the report by then.",
    "verb": "try",
    "answer": "will be trying",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "by"
    ],
    "vi": "Tôi sẽ cố gắng hoàn thành bản báo cáo vào thời điểm đó."
  },
  {
    "id": 107,
    "sentence": "We ______ (talk) about this for hours by the end of the meeting.",
    "verb": "talk",
    "answer": "will have been talking",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the end"
    ],
    "vi": "Đến cuối cuộc họp, chúng tôi sẽ đã thảo luận về vấn đề này được nhiều giờ rồi."
  },
  {
    "id": 108,
    "sentence": "I ______ (read) an interesting book last month.",
    "verb": "read",
    "answer": "read",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last"
    ],
    "vi": "Tôi đã đọc một cuốn sách thú vị vào tháng trước."
  },
  {
    "id": 109,
    "sentence": "We ______ (know) about this problem for a long time.",
    "verb": "know",
    "answer": "have known",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "a long time"
    ],
    "vi": "Chúng tôi đã biết về vấn đề này từ lâu rồi."
  },
  {
    "id": 110,
    "sentence": "I ______ (study) for the exam all weekend.",
    "verb": "study",
    "answer": "will be studying",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "all weekend"
    ],
    "vi": "Tôi sẽ học bài cho kỳ thi suốt cả cuối tuần."
  },
  {
    "id": 111,
    "sentence": "We ______ (need) more time to finish the project yesterday, but we managed somehow.",
    "verb": "need",
    "answer": "needed",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "yesterday"
    ],
    "vi": "Chúng tôi đã cần thêm thời gian để hoàn thành dự án hôm qua, nhưng bằng cách nào đó chúng tôi đã xoay xở được."
  },
  {
    "id": 112,
    "sentence": "I ______ (just / arrive) home when the phone rang.",
    "verb": "just / arrive",
    "answer": "had just arrived",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "just",
      "when"
    ],
    "vi": "Tôi vừa về đến nhà thì điện thoại reo."
  },
  {
    "id": 113,
    "sentence": "Look! The baby ______ (sleep).",
    "verb": "sleep",
    "answer": "is sleeping",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Nhìn kìa! Em bé đang ngủ."
  },
  {
    "id": 114,
    "sentence": "They ______ (complain) about the service for months by the improvement.",
    "verb": "complain",
    "answer": "will have been complaining",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "Đến khi có sự cải thiện, họ đã phàn nàn về dịch vụ này suốt nhiều tháng trời."
  },
  {
    "id": 115,
    "sentence": "They ______ (not decide) yet when I asked them.",
    "verb": "not decide",
    "answer": "had not decided / hadn't decided",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "yet",
      "when"
    ],
    "vi": "Họ vẫn chưa quyết định khi tôi hỏi họ."
  },
  {
    "id": 116,
    "sentence": "He ______ (not call) me yet.",
    "verb": "not call",
    "answer": "has not called / hasn't called",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "yet"
    ],
    "vi": "Anh ấy vẫn chưa gọi cho tôi."
  },
  {
    "id": 117,
    "sentence": "I ______ (see) that movie last month.",
    "verb": "see",
    "answer": "saw",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last"
    ],
    "vi": "Tôi đã xem bộ phim đó vào tháng trước."
  },
  {
    "id": 118,
    "sentence": "He ______ (write) his novel for two years.",
    "verb": "write",
    "answer": "has been writing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for two years"
    ],
    "vi": "Anh ấy đã viết cuốn tiểu thuyết của mình được hai năm rồi."
  },
  {
    "id": 119,
    "sentence": "We ______ (wait) for the results of the exam.",
    "verb": "wait",
    "answer": "are waiting",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Chúng tôi đang chờ kết quả kỳ thi."
  },
  {
    "id": 120,
    "sentence": "He ______ (try) to open the door with the wrong key.",
    "verb": "try",
    "answer": "was trying",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "Anh ấy đã cố gắng mở cửa bằng chiếc chìa khóa sai."
  },
  {
    "id": 121,
    "sentence": "He ______ (study) medicine for seven years before graduating.",
    "verb": "study",
    "answer": "had been studying",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "Anh ấy đã theo học ngành y được bảy năm trước khi tốt nghiệp."
  },
  {
    "id": 122,
    "sentence": "They ______ (not eat) meat.",
    "verb": "not eat",
    "answer": "do not eat / don't eat",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Họ không ăn thịt."
  },
  {
    "id": 123,
    "sentence": "I ______ (never / be) to Europe before that trip.",
    "verb": "never / be",
    "answer": "had never been",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "never",
      "before"
    ],
    "vi": "Tôi chưa từng đến châu Âu trước chuyến đi đó."
  },
  {
    "id": 124,
    "sentence": "I ______ (see) that painting before in a museum.",
    "verb": "see",
    "answer": "had seen",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Tôi đã từng thấy bức tranh đó trước đây trong một bảo tàng."
  },
  {
    "id": 125,
    "sentence": "We ______ (know) each other for a decade by next month.",
    "verb": "know",
    "answer": "will have known",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by next month"
    ],
    "vi": "Đến tháng tới, chúng tôi sẽ quen biết nhau được một thập kỷ."
  },
  {
    "id": 126,
    "sentence": "He ______ (open) a new store next month.",
    "verb": "open",
    "answer": "will open",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next"
    ],
    "vi": "Anh ấy sẽ mở một cửa hàng mới vào tháng tới."
  },
  {
    "id": 127,
    "sentence": "We ______ (celebrate) our anniversary next month.",
    "verb": "celebrate",
    "answer": "will be celebrating",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next"
    ],
    "vi": "Chúng tôi sẽ kỷ niệm ngày kỷ niệm của mình vào tháng tới."
  },
  {
    "id": 128,
    "sentence": "He ______ (search) for the solution for a long time by then.",
    "verb": "search",
    "answer": "will have been searching",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by then"
    ],
    "vi": "Đến lúc đó, anh ấy đã tìm kiếm giải pháp được một thời gian dài rồi."
  },
  {
    "id": 129,
    "sentence": "I ______ (have) this laptop for three years.",
    "verb": "have",
    "answer": "have had",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "for"
    ],
    "vi": "Tôi đã sở hữu chiếc máy tính xách tay này được ba năm rồi."
  },
  {
    "id": 130,
    "sentence": "She ______ (book) the tickets online.",
    "verb": "book",
    "answer": "will book",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Cô ấy sẽ đặt vé trực tuyến."
  },
  {
    "id": 131,
    "sentence": "She ______ (not come) to the party last Saturday.",
    "verb": "not come",
    "answer": "did not come / didn't come",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last"
    ],
    "vi": "Cô ấy đã không đến bữa tiệc vào thứ Bảy tuần trước."
  },
  {
    "id": 132,
    "sentence": "She ______ (study) for her exam this week.",
    "verb": "study",
    "answer": "is studying",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Cô ấy đang ôn thi trong tuần này."
  },
  {
    "id": 133,
    "sentence": "I ______ (see) that movie before.",
    "verb": "see",
    "answer": "have seen",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "before"
    ],
    "vi": "Tôi đã xem bộ phim đó rồi."
  },
  {
    "id": 134,
    "sentence": "I ______ (hope) for good news for weeks before I received it.",
    "verb": "hope",
    "answer": "had been hoping",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "Tôi đã hy vọng vào tin tốt suốt nhiều tuần trước khi nhận được nó."
  },
  {
    "id": 135,
    "sentence": "She ______ (wear) a white dress at the wedding.",
    "verb": "wear",
    "answer": "will be wearing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "Cô ấy sẽ mặc một chiếc váy trắng tại đám cưới."
  },
  {
    "id": 136,
    "sentence": "She ______ (not attend) the meeting tomorrow evening; she will be travelling.",
    "verb": "not attend",
    "answer": "will not be attending / won't be attending",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "tomorrow"
    ],
    "vi": "Cô ấy sẽ không tham dự cuộc họp vào tối mai; cô ấy sẽ đi du lịch."
  },
  {
    "id": 137,
    "sentence": "She ______ (learn) three languages by the time she finishes university.",
    "verb": "learn",
    "answer": "will have learned / will have learnt",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by",
      "by the time"
    ],
    "vi": "Cô ấy sẽ học được ba ngôn ngữ vào thời điểm cô ấy tốt nghiệp đại học."
  },
  {
    "id": 138,
    "sentence": "She ______ (visit) her grandparents every month.",
    "verb": "visit",
    "answer": "visits",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "every month"
    ],
    "vi": "She visits (visit) her grandparents every month."
  },
  {
    "id": 139,
    "sentence": "My brother ______ (play) the guitar very well.",
    "verb": "play",
    "answer": "plays",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Anh trai tôi chơi đàn guitar rất giỏi."
  },
  {
    "id": 140,
    "sentence": "We ______ (celebrate) his birthday next Saturday.",
    "verb": "celebrate",
    "answer": "will celebrate",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next"
    ],
    "vi": "Chúng ta sẽ tổ chức kỷ niệm sinh nhật của anh ấy vào thứ Bảy tuần tới."
  },
  {
    "id": 141,
    "sentence": "I ______ (work) from home next Friday.",
    "verb": "work",
    "answer": "will be working",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next"
    ],
    "vi": "Tôi sẽ làm việc tại nhà vào thứ Sáu tuần tới."
  },
  {
    "id": 142,
    "sentence": "She ______ (hope) for a positive outcome for weeks by the announcement.",
    "verb": "hope",
    "answer": "will have been hoping",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "Đến thời điểm có thông báo, cô ấy đã hy vọng vào một kết quả tích cực suốt nhiều tuần rồi."
  },
  {
    "id": 143,
    "sentence": "They ______ (sell) their old house.",
    "verb": "sell",
    "answer": "have sold",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Họ đã bán ngôi nhà cũ của mình."
  },
  {
    "id": 144,
    "sentence": "They ______ (renovate) their house for weeks.",
    "verb": "renovate",
    "answer": "have been renovating",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Họ đã cải tạo ngôi nhà của mình suốt nhiều tuần nay."
  },
  {
    "id": 145,
    "sentence": "They ______ (build) this house in 2010.",
    "verb": "build",
    "answer": "built",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Họ đã xây ngôi nhà này vào năm 2010."
  },
  {
    "id": 146,
    "sentence": "The Earth ______ (go) around the Sun.",
    "verb": "go",
    "answer": "goes",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Trái Đất quay quanh Mặt Trời."
  },
  {
    "id": 147,
    "sentence": "I ______ (check) my emails regularly while on holiday.",
    "verb": "check",
    "answer": "will be checking",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "while"
    ],
    "vi": "Tôi sẽ thường xuyên kiểm tra email của mình trong thời gian đi nghỉ."
  },
  {
    "id": 148,
    "sentence": "I ______ (watch) TV when she called.",
    "verb": "watch",
    "answer": "was watching",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Tôi đang xem tivi thì cô ấy gọi đến."
  },
  {
    "id": 149,
    "sentence": "He ______ (forget) my birthday again.",
    "verb": "forget",
    "answer": "has forgotten",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Anh ấy lại quên sinh nhật tôi rồi."
  },
  {
    "id": 150,
    "sentence": "We ______ (begin) the meeting before the manager arrived.",
    "verb": "begin",
    "answer": "had begun",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Chúng tôi đã bắt đầu cuộc họp trước khi người quản lý đến."
  },
  {
    "id": 151,
    "sentence": "He ______ (fix) the car for hours before he managed to repair it.",
    "verb": "fix",
    "answer": "had been fixing",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "Anh ấy đã sửa chiếc xe suốt nhiều giờ trước khi có thể sửa xong nó."
  },
  {
    "id": 152,
    "sentence": "They ______ (live) abroad for a long time.",
    "verb": "live",
    "answer": "have been living",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Họ đã sống ở nước ngoài một thời gian dài."
  },
  {
    "id": 153,
    "sentence": "They ______ (play) tennis for two hours when it started to rain.",
    "verb": "play",
    "answer": "had been playing",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "when"
    ],
    "vi": "Họ đã chơi quần vợt được hai tiếng đồng hồ thì trời bắt đầu mưa."
  },
  {
    "id": 154,
    "sentence": "We ______ (see) significant improvements by the end of the quarter.",
    "verb": "see",
    "answer": "will have seen",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "Đến cuối quý, chúng ta sẽ thấy những cải thiện đáng kể."
  },
  {
    "id": 155,
    "sentence": "She ______ (explain) everything clearly.",
    "verb": "explain",
    "answer": "will explain",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Cô ấy sẽ giải thích mọi thứ một cách rõ ràng."
  },
  {
    "id": 156,
    "sentence": "She ______ (cook) all afternoon before the guests arrived.",
    "verb": "cook",
    "answer": "had been cooking",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "Cô ấy đã nấu nướng suốt cả buổi chiều trước khi các vị khách đến."
  },
  {
    "id": 157,
    "sentence": "They ______ (win) the match if they play well.",
    "verb": "win",
    "answer": "will win",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Họ sẽ thắng trận đấu nếu họ chơi tốt."
  },
  {
    "id": 158,
    "sentence": "He ______ (send) the email an hour ago.",
    "verb": "send",
    "answer": "sent",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "ago"
    ],
    "vi": "Anh ấy đã gửi email cách đây một giờ."
  },
  {
    "id": 159,
    "sentence": "We ______ (plan) our next trip during the holidays.",
    "verb": "plan",
    "answer": "will be planning",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next"
    ],
    "vi": "Chúng tôi sẽ lên kế hoạch cho chuyến đi tiếp theo của mình vào dịp nghỉ lễ."
  },
  {
    "id": 160,
    "sentence": "They ______ (move) to their new house by Christmas.",
    "verb": "move",
    "answer": "will have moved",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "Họ sẽ chuyển đến ngôi nhà mới của mình trước dịp Giáng sinh."
  },
  {
    "id": 161,
    "sentence": "I ______ (check) the information and get back to you.",
    "verb": "check",
    "answer": "will check",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Tôi sẽ kiểm tra thông tin và phản hồi lại cho bạn."
  },
  {
    "id": 162,
    "sentence": "I ______ (read) the book for a week when I finally finished it.",
    "verb": "read",
    "answer": "had been reading",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "when"
    ],
    "vi": "Tôi đã đọc cuốn sách đó được một tuần thì cuối cùng cũng đọc xong."
  },
  {
    "id": 163,
    "sentence": "She ______ (pass) all her exams by June.",
    "verb": "pass",
    "answer": "will have passed",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "Cô ấy sẽ hoàn thành tất cả các kỳ thi của mình trước tháng Sáu."
  },
  {
    "id": 164,
    "sentence": "They ______ (stand) in the queue for an hour before the doors opened.",
    "verb": "stand",
    "answer": "had stood",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Họ đã đứng xếp hàng được một tiếng đồng hồ trước khi các cánh cửa mở ra."
  },
  {
    "id": 165,
    "sentence": "I ______ (read) a book on the plane.",
    "verb": "read",
    "answer": "will be reading",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "Tôi sẽ đọc một cuốn sách trên máy bay."
  },
  {
    "id": 166,
    "sentence": "They ______ (play) football at 5 p.m. yesterday.",
    "verb": "play",
    "answer": "were playing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "yesterday"
    ],
    "vi": "They were playing (play) football at 5 p.m. yesterday."
  },
  {
    "id": 167,
    "sentence": "She ______ (speak) French and Spanish fluently.",
    "verb": "speak",
    "answer": "speaks",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Cô ấy nói tiếng Pháp và tiếng Tây Ban Nha thành thạo."
  },
  {
    "id": 168,
    "sentence": "We ______ (stay) at a hotel this week.",
    "verb": "stay",
    "answer": "are staying",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Tuần này chúng tôi đang ở tại một khách sạn."
  },
  {
    "id": 169,
    "sentence": "I ______ (go) to the cinema yesterday.",
    "verb": "go",
    "answer": "went",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "yesterday"
    ],
    "vi": "Tôi đã đi xem phim vào ngày hôm qua."
  },
  {
    "id": 170,
    "sentence": "I ______ (think) about the exam results all night.",
    "verb": "think",
    "answer": "was thinking",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "Tôi đã suy nghĩ về kết quả kỳ thi suốt cả đêm."
  },
  {
    "id": 171,
    "sentence": "They ______ (move) to a bigger apartment.",
    "verb": "move",
    "answer": "will move",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Họ sẽ chuyển đến một căn hộ lớn hơn."
  },
  {
    "id": 172,
    "sentence": "I ______ (not use) my laptop at the moment.",
    "verb": "not use",
    "answer": "am not using",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "at the moment"
    ],
    "vi": "Hiện tại tôi không sử dụng máy tính xách tay của mình."
  },
  {
    "id": 173,
    "sentence": "He ______ (run) for two hours by the time he finishes the race.",
    "verb": "run",
    "answer": "will have been running",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time"
    ],
    "vi": "Anh ấy sẽ chạy được hai tiếng đồng hồ vào thời điểm anh ấy hoàn thành cuộc đua."
  },
  {
    "id": 174,
    "sentence": "They ______ (build) the house before the storm came.",
    "verb": "build",
    "answer": "had built",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Họ đã xây ngôi nhà trước khi cơn bão ập đến."
  },
  {
    "id": 175,
    "sentence": "They ______ (decide) on a location by next week.",
    "verb": "decide",
    "answer": "will have decided",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by",
      "next"
    ],
    "vi": "Họ sẽ quyết định xong địa điểm vào tuần tới."
  },
  {
    "id": 176,
    "sentence": "He ______ (listen) to music when I entered the room.",
    "verb": "listen",
    "answer": "was listening",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Anh ấy đang nghe nhạc thì tôi bước vào phòng."
  },
  {
    "id": 177,
    "sentence": "They ______ (stand) in the rain for an hour.",
    "verb": "stand",
    "answer": "stood",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "for an hour"
    ],
    "vi": "Họ đã đứng dưới mưa suốt một tiếng đồng hồ."
  },
  {
    "id": 178,
    "sentence": "She ______ (find) a solution eventually.",
    "verb": "find",
    "answer": "will find",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Cuối cùng cô ấy sẽ tìm ra giải pháp."
  },
  {
    "id": 179,
    "sentence": "We ______ (prepare) for the party right now.",
    "verb": "prepare",
    "answer": "are preparing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "right now"
    ],
    "vi": "Chúng tôi đang chuẩn bị cho bữa tiệc ngay lúc này."
  },
  {
    "id": 180,
    "sentence": "I ______ (believe) you are right.",
    "verb": "believe",
    "answer": "believe",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Tôi tin là bạn đúng."
  },
  {
    "id": 181,
    "sentence": "They ______ (win) three championships by next season.",
    "verb": "win",
    "answer": "will have won",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by",
      "next"
    ],
    "vi": "Họ sẽ giành được ba chức vô địch vào mùa giải tới."
  },
  {
    "id": 182,
    "sentence": "They ______ (not come) to the party tonight.",
    "verb": "not come",
    "answer": "are not coming / aren't coming",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Họ sẽ không đến dự tiệc tối nay."
  },
  {
    "id": 183,
    "sentence": "He ______ (eat) lunch when his colleague interrupted him.",
    "verb": "eat",
    "answer": "was eating",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Anh ấy đang ăn trưa thì đồng nghiệp ngắt lời anh ấy."
  },
  {
    "id": 184,
    "sentence": "She ______ (practise) the piano for three hours by 6 p.m.",
    "verb": "practise",
    "answer": "will have been practising",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "Đến 6 giờ chiều, cô ấy sẽ luyện tập đàn piano được ba tiếng đồng hồ."
  },
  {
    "id": 185,
    "sentence": "They ______ (play) football this time next week.",
    "verb": "play",
    "answer": "will be playing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next",
      "this time"
    ],
    "vi": "Vào thời điểm này tuần tới, họ sẽ đang chơi bóng đá."
  },
  {
    "id": 186,
    "sentence": "The moon ______ (orbit) the Earth.",
    "verb": "orbit",
    "answer": "orbits",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Mặt trăng quay quanh Trái Đất."
  },
  {
    "id": 187,
    "sentence": "We ______ (spend) all our money on the trip.",
    "verb": "spend",
    "answer": "spent",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Chúng tôi đã tiêu hết số tiền của mình cho chuyến đi."
  },
  {
    "id": 188,
    "sentence": "We ______ (discuss) this issue many times.",
    "verb": "discuss",
    "answer": "have discussed",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Chúng tôi đã thảo luận về vấn đề này nhiều lần."
  },
  {
    "id": 189,
    "sentence": "Look! Your friend ______ (wave) at you.",
    "verb": "wave",
    "answer": "is waving",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "look!"
    ],
    "vi": "Nhìn kìa! Bạn của bạn đang vẫy tay với bạn đấy."
  },
  {
    "id": 190,
    "sentence": "She ______ (not work) at that company last year.",
    "verb": "not work",
    "answer": "was not working / wasn't working",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "last"
    ],
    "vi": "Cô ấy đã không làm việc tại công ty đó vào năm ngoái."
  },
  {
    "id": 191,
    "sentence": "I ______ (call) you tomorrow.",
    "verb": "call",
    "answer": "will call",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "tomorrow"
    ],
    "vi": "Tôi sẽ gọi cho bạn vào ngày mai."
  },
  {
    "id": 192,
    "sentence": "She ______ (feel) unwell since last night.",
    "verb": "feel",
    "answer": "has been feeling",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since",
      "last night"
    ],
    "vi": "Cô ấy cảm thấy không khỏe từ tối qua."
  },
  {
    "id": 193,
    "sentence": "Cats ______ (sleep) a lot during the day.",
    "verb": "sleep",
    "answer": "sleep",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Mèo ngủ rất nhiều vào ban ngày."
  },
  {
    "id": 194,
    "sentence": "They ______ (play) football in the park now.",
    "verb": "play",
    "answer": "are playing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "now"
    ],
    "vi": "Họ đang chơi bóng đá trong công viên."
  },
  {
    "id": 195,
    "sentence": "She ______ (feel) stressed for months before taking a break.",
    "verb": "feel",
    "answer": "had been feeling",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "Cô ấy đã cảm thấy căng thẳng suốt nhiều tháng trước khi tạm nghỉ ngơi."
  },
  {
    "id": 196,
    "sentence": "They ______ (choose) the wrong candidate.",
    "verb": "choose",
    "answer": "chose",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Họ đã chọn sai ứng viên."
  },
  {
    "id": 197,
    "sentence": "We ______ (see) each other soon.",
    "verb": "see",
    "answer": "will see",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "soon"
    ],
    "vi": "Chúng ta sẽ sớm gặp lại nhau."
  },
  {
    "id": 198,
    "sentence": "I ______ (dream) about this moment for years by the time it happens.",
    "verb": "dream",
    "answer": "will have been dreaming",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time"
    ],
    "vi": "Đến thời điểm khoảnh khắc này xảy ra, tôi đã mơ về nó suốt nhiều năm rồi."
  },
  {
    "id": 199,
    "sentence": "We ______ (have) lunch at 1 p.m. yesterday.",
    "verb": "have",
    "answer": "were having",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "yesterday"
    ],
    "vi": "Chúng tôi đang ăn trưa vào lúc 1 giờ chiều hôm qua."
  },
  {
    "id": 200,
    "sentence": "She ______ (grow) the business steadily for a decade by the expansion.",
    "verb": "grow",
    "answer": "will have been growing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the expansion"
    ],
    "vi": "She will have been growing (grow) the business steadily for a decade by the expansion."
  },
  {
    "id": 201,
    "sentence": "We ______ (live) in this house since 2018.",
    "verb": "live",
    "answer": "have been living",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since"
    ],
    "vi": "We have been living (live) in this house since 2018."
  },
  {
    "id": 202,
    "sentence": "We ______ (hope) for the best.",
    "verb": "hope",
    "answer": "will hope",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "We will hope (hope) for the best."
  },
  {
    "id": 203,
    "sentence": "He ______ (drive) for hours before he found a petrol station.",
    "verb": "drive",
    "answer": "had driven",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "He had driven (drive) for hours before he found a petrol station."
  },
  {
    "id": 204,
    "sentence": "We ______ (travel) around Europe next summer.",
    "verb": "travel",
    "answer": "will be travelling",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next"
    ],
    "vi": "We will be travelling (travel) around Europe next summer."
  },
  {
    "id": 205,
    "sentence": "We ______ (decide) to stay at home.",
    "verb": "decide",
    "answer": "decided",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "We decided (decide) to stay at home."
  },
  {
    "id": 206,
    "sentence": "I ______ (listen) to this podcast for the past hour.",
    "verb": "listen",
    "answer": "have been listening",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "I have been listening (listen) to this podcast for the past hour."
  },
  {
    "id": 207,
    "sentence": "He ______ (run) to catch the bus.",
    "verb": "run",
    "answer": "was running",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "He was running (run) to catch the bus."
  },
  {
    "id": 208,
    "sentence": "I ______ just ______ (receive) a message from her.",
    "verb": "receive",
    "answer": "have, received",
    "blanks": 2,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "just"
    ],
    "vi": "I have   received just have   received (receive) a message from her."
  },
  {
    "id": 209,
    "sentence": "My sister ______ (study) English every evening.",
    "verb": "study",
    "answer": "studies",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "every",
      "ever"
    ],
    "vi": "My sister studies (study) English every evening."
  },
  {
    "id": 210,
    "sentence": "They ______ (discuss) the issue thoroughly before making a decision.",
    "verb": "discuss",
    "answer": "had discussed",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "They had discussed (discuss) the issue thoroughly before making a decision."
  },
  {
    "id": 211,
    "sentence": "We ______ (work) together for five years.",
    "verb": "work",
    "answer": "have worked",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "for"
    ],
    "vi": "We have worked (work) together for five years."
  },
  {
    "id": 212,
    "sentence": "We ______ (discuss) the problem for hours.",
    "verb": "discuss",
    "answer": "have been discussing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "We have been discussing (discuss) the problem for hours."
  },
  {
    "id": 213,
    "sentence": "She ______ (write) three emails today.",
    "verb": "write",
    "answer": "has written",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "She has written (write) three emails today."
  },
  {
    "id": 214,
    "sentence": "He ______ (lose) his wallet on the bus.",
    "verb": "lose",
    "answer": "lost",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "He lost (lose) his wallet on the bus."
  },
  {
    "id": 215,
    "sentence": "She ______ (practise) the piano since 9 a.m.",
    "verb": "practise",
    "answer": "has been practising",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since"
    ],
    "vi": "She has been practising (practise) the piano since 9 a.m."
  },
  {
    "id": 216,
    "sentence": "I ______ (not sleep) at midnight tomorrow; I will still be studying.",
    "verb": "not sleep",
    "answer": "will not be sleeping / won't be sleeping",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "at midnight",
      "tomorrow"
    ],
    "vi": "Tôi sẽ không ngủ lúc nửa đêm ngày mai; tôi vẫn sẽ đang học."
  },
  {
    "id": 217,
    "sentence": "She ______ (write) her thesis throughout the summer.",
    "verb": "write",
    "answer": "will be writing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "throughout"
    ],
    "vi": "She will be writing (write) her thesis throughout the summer."
  },
  {
    "id": 218,
    "sentence": "He ______ (not like) getting up early.",
    "verb": "not like",
    "answer": "does not like / doesn't like",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "He does not like (not like) getting up early."
  },
  {
    "id": 219,
    "sentence": "He ______ (check) his emails when the computer crashed.",
    "verb": "check",
    "answer": "was checking",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "He was checking (check) his emails when the computer crashed."
  },
  {
    "id": 220,
    "sentence": "I ______ (hear) the results by Friday afternoon.",
    "verb": "hear",
    "answer": "will have heard",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by",
      "after"
    ],
    "vi": "I will have heard (hear) the results by Friday afternoon."
  },
  {
    "id": 221,
    "sentence": "He ______ (drive) for six hours when he decided to take a break.",
    "verb": "drive",
    "answer": "had been driving",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "when"
    ],
    "vi": "He had been driving (drive) for six hours when he decided to take a break."
  },
  {
    "id": 222,
    "sentence": "We ______ (talk) on the phone for over an hour.",
    "verb": "talk",
    "answer": "have been talking",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "We have been talking (talk) on the phone for over an hour."
  },
  {
    "id": 223,
    "sentence": "By this time next year I ______ (graduate).",
    "verb": "graduate",
    "answer": "will have graduated",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by",
      "next",
      "this time"
    ],
    "vi": "By this time next year I will have graduated (graduate)."
  },
  {
    "id": 224,
    "sentence": "He ______ (feel) very tired after the long journey.",
    "verb": "feel",
    "answer": "felt",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "after"
    ],
    "vi": "He felt (feel) very tired after the long journey."
  },
  {
    "id": 225,
    "sentence": "They ______ (not work) next Sunday; they will be resting after a busy week.",
    "verb": "not work",
    "answer": "will not be working / won't be working",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next Sunday"
    ],
    "vi": "Họ sẽ không làm việc vào Chủ nhật tuần tới; họ sẽ nghỉ ngơi sau một tuần bận rộn."
  },
  {
    "id": 226,
    "sentence": "We ______ (wait) for the bus at that time.",
    "verb": "wait",
    "answer": "were waiting",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "at that time"
    ],
    "vi": "We were waiting (wait) for the bus at that time."
  },
  {
    "id": 227,
    "sentence": "He ______ (buy) a new phone two days ago.",
    "verb": "buy",
    "answer": "bought",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "ago"
    ],
    "vi": "He bought (buy) a new phone two days ago."
  },
  {
    "id": 228,
    "sentence": "They ______ (train) hard for the marathon.",
    "verb": "train",
    "answer": "have been training",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "They have been training (train) hard for the marathon."
  },
  {
    "id": 229,
    "sentence": "He ______ (run) for an hour.",
    "verb": "run",
    "answer": "has been running",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "He has been running (run) for an hour."
  },
  {
    "id": 230,
    "sentence": "I promise I ______ (never / reveal) your secret to anyone.",
    "verb": "never / reveal",
    "answer": "will never reveal",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "promise"
    ],
    "vi": "Tôi hứa sẽ không bao giờ tiết lộ bí mật của bạn cho bất kỳ ai."
  },
  {
    "id": 231,
    "sentence": "She ______ (learn) how to drive a car.",
    "verb": "learn",
    "answer": "is learning",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "She is learning (learn) how to drive a car."
  },
  {
    "id": 232,
    "sentence": "She ______ (wear) a beautiful dress today.",
    "verb": "wear",
    "answer": "is wearing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "She is wearing (wear) a beautiful dress today."
  },
  {
    "id": 233,
    "sentence": "He ______ (lose) his keys so he couldn't open the door.",
    "verb": "lose",
    "answer": "had lost",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [],
    "vi": "He had lost (lose) his keys so he couldn't open the door."
  },
  {
    "id": 234,
    "sentence": "They ______ (choose) the wrong path so they got lost.",
    "verb": "choose",
    "answer": "had chosen",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [],
    "vi": "They had chosen (choose) the wrong path so they got lost."
  },
  {
    "id": 235,
    "sentence": "They ______ (buy) a new house next year.",
    "verb": "buy",
    "answer": "will buy",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next"
    ],
    "vi": "They will buy (buy) a new house next year."
  },
  {
    "id": 236,
    "sentence": "I ______ (read) a book when the lights went out.",
    "verb": "read",
    "answer": "was reading",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "I was reading (read) a book when the lights went out."
  },
  {
    "id": 237,
    "sentence": "He ______ (not speak) French.",
    "verb": "not speak",
    "answer": "does not speak / doesn't speak",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "He does not speak (not speak) French."
  },
  {
    "id": 238,
    "sentence": "They ______ (announce) the results next week.",
    "verb": "announce",
    "answer": "will announce",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next"
    ],
    "vi": "They will announce (announce) the results next week."
  },
  {
    "id": 239,
    "sentence": "We ______ (travel) to Japan next summer.",
    "verb": "travel",
    "answer": "will travel",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next"
    ],
    "vi": "We will travel (travel) to Japan next summer."
  },
  {
    "id": 240,
    "sentence": "They ______ (buy) the tickets online before going to the cinema.",
    "verb": "buy",
    "answer": "had bought",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "They had bought (buy) the tickets online before going to the cinema."
  },
  {
    "id": 241,
    "sentence": "They ______ (clean) the house all morning.",
    "verb": "clean",
    "answer": "have been cleaning",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "all morning"
    ],
    "vi": "They have been cleaning (clean) the house all morning."
  },
  {
    "id": 242,
    "sentence": "She ______ (teach) mathematics at a high school.",
    "verb": "teach",
    "answer": "teaches",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "She teaches (teach) mathematics at a high school."
  },
  {
    "id": 243,
    "sentence": "I ______ (never / forget) this moment.",
    "verb": "never / forget",
    "answer": "will never forget",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "never"
    ],
    "vi": "I will never forget (never / forget) this moment."
  },
  {
    "id": 244,
    "sentence": "It often ______ (rain) in autumn.",
    "verb": "rain",
    "answer": "rains",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "often"
    ],
    "vi": "It often rains (rain) in autumn."
  },
  {
    "id": 245,
    "sentence": "We ______ (work) together on the project for weeks before completing it.",
    "verb": "work",
    "answer": "had been working",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "We had been working (work) together on the project for weeks before completing it."
  },
  {
    "id": 246,
    "sentence": "We ______ (prepare) for the exam all week.",
    "verb": "prepare",
    "answer": "have been preparing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for",
      "all week"
    ],
    "vi": "We have been preparing (prepare) for the exam all week."
  },
  {
    "id": 247,
    "sentence": "She ______ (tell) me the story before, so I already knew it.",
    "verb": "tell",
    "answer": "had told",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "already",
      "before"
    ],
    "vi": "She had told (tell) me the story before, so I already knew it."
  },
  {
    "id": 248,
    "sentence": "I ______ (exercise) regularly to stay healthy.",
    "verb": "exercise",
    "answer": "have been exercising",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "I have been exercising (exercise) regularly to stay healthy."
  },
  {
    "id": 249,
    "sentence": "She ______ (become) a successful businesswoman.",
    "verb": "become",
    "answer": "has become",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "She has become (become) a successful businesswoman."
  },
  {
    "id": 250,
    "sentence": "She ______ (write) emails all morning.",
    "verb": "write",
    "answer": "has been writing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "all morning"
    ],
    "vi": "She has been writing (write) emails all morning."
  },
  {
    "id": 251,
    "sentence": "They ______ (win) the championship twice.",
    "verb": "win",
    "answer": "have won",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "They have won (win) the championship twice."
  },
  {
    "id": 252,
    "sentence": "He ______ (check) the data carefully for days by the presentation.",
    "verb": "check",
    "answer": "will have been checking",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "He will have been checking (check) the data carefully for days by the presentation."
  },
  {
    "id": 253,
    "sentence": "The river ______ (flow) into the sea.",
    "verb": "flow",
    "answer": "flows",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "The river flows (flow) into the sea."
  },
  {
    "id": 254,
    "sentence": "He ______ (take) the train to the city.",
    "verb": "take",
    "answer": "took",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "He took (take) the train to the city."
  },
  {
    "id": 255,
    "sentence": "She ______ (teach) a class at that time.",
    "verb": "teach",
    "answer": "will be teaching",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "at that time"
    ],
    "vi": "She will be teaching (teach) a class at that time."
  },
  {
    "id": 256,
    "sentence": "We ______ (already / book) the tickets when the prices went up.",
    "verb": "already / book",
    "answer": "had already booked",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "already",
      "when"
    ],
    "vi": "We had already booked (already / book) the tickets when the prices went up."
  },
  {
    "id": 257,
    "sentence": "He ______ (speak) publicly about the issue for months by the legislation.",
    "verb": "speak",
    "answer": "will have been speaking",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "He will have been speaking (speak) publicly about the issue for months by the legislation."
  },
  {
    "id": 258,
    "sentence": "I ______ (read) the book before watching the film adaptation.",
    "verb": "read",
    "answer": "had read",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "I had read (read) the book before watching the film adaptation."
  },
  {
    "id": 259,
    "sentence": "I ______ (remember) to call my parents.",
    "verb": "remember",
    "answer": "will remember",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "I will remember (remember) to call my parents."
  },
  {
    "id": 260,
    "sentence": "They ______ (complete) the course successfully.",
    "verb": "complete",
    "answer": "have completed",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "They have completed (complete) the course successfully."
  },
  {
    "id": 261,
    "sentence": "We ______ (meet) at the café at 3 p.m.",
    "verb": "meet",
    "answer": "will meet",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "We will meet (meet) at the café at 3 p.m."
  },
  {
    "id": 262,
    "sentence": "I ______ (visit) all the provinces in Vietnam by 2030.",
    "verb": "visit",
    "answer": "will have visited",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "I will have visited (visit) all the provinces in Vietnam by 2030."
  },
  {
    "id": 263,
    "sentence": "They ______ (train) hard for the upcoming competition.",
    "verb": "train",
    "answer": "will be training",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "They will be training (train) hard for the upcoming competition."
  },
  {
    "id": 264,
    "sentence": "He ______ (run) for an hour when he stopped to rest.",
    "verb": "run",
    "answer": "had been running",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "when"
    ],
    "vi": "He had been running (run) for an hour when he stopped to rest."
  },
  {
    "id": 265,
    "sentence": "She ______ (write) five books by the age of forty.",
    "verb": "write",
    "answer": "will have written",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [],
    "vi": "She will have written (write) five books by the age of forty."
  },
  {
    "id": 266,
    "sentence": "She ______ (clean) the house when the guests arrived.",
    "verb": "clean",
    "answer": "was cleaning",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "She was cleaning (clean) the house when the guests arrived."
  },
  {
    "id": 267,
    "sentence": "They ______ (leave) early because of the traffic.",
    "verb": "leave",
    "answer": "left",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "They left (leave) early because of the traffic."
  },
  {
    "id": 268,
    "sentence": "She ______ (cry) for a long time.",
    "verb": "cry",
    "answer": "has been crying",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "She has been crying (cry) for a long time."
  },
  {
    "id": 269,
    "sentence": "She ______ (practise) yoga every day for months before the retreat.",
    "verb": "practise",
    "answer": "had been practising",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "She had been practising (practise) yoga every day for months before the retreat."
  },
  {
    "id": 270,
    "sentence": "I ______ (break) the record by the end of the competition.",
    "verb": "break",
    "answer": "will have broken",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "I will have broken (break) the record by the end of the competition."
  },
  {
    "id": 271,
    "sentence": "She ______ (wear) the same clothes all day before she changed.",
    "verb": "wear",
    "answer": "had been wearing",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "all day",
      "before"
    ],
    "vi": "She had been wearing (wear) the same clothes all day before she changed."
  },
  {
    "id": 272,
    "sentence": "We ______ (work) on the project together last week.",
    "verb": "work",
    "answer": "were working",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "last"
    ],
    "vi": "We were working (work) on the project together last week."
  },
  {
    "id": 273,
    "sentence": "She ______ (hope) for good results from the test.",
    "verb": "hope",
    "answer": "will be hoping",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "She will be hoping (hope) for good results from the test."
  },
  {
    "id": 274,
    "sentence": "I ______ (exercise) regularly for months before the competition.",
    "verb": "exercise",
    "answer": "had been exercising",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "I had been exercising (exercise) regularly for months before the competition."
  },
  {
    "id": 275,
    "sentence": "She ______ (practise) the piano all afternoon.",
    "verb": "practise",
    "answer": "will be practising",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "all afternoon",
      "after"
    ],
    "vi": "She will be practising (practise) the piano all afternoon."
  },
  {
    "id": 276,
    "sentence": "She ______ (practise) the piano for years before her first concert.",
    "verb": "practise",
    "answer": "had been practising",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for years",
      "before"
    ],
    "vi": "She had been practising (practise) the piano for years before her first concert."
  },
  {
    "id": 277,
    "sentence": "Children ______ (love) ice cream.",
    "verb": "love",
    "answer": "love",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Children love (love) ice cream."
  },
  {
    "id": 278,
    "sentence": "Look at the sky! The sun ______ (set).",
    "verb": "set",
    "answer": "is setting",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Look at the sky! The sun is setting (set)."
  },
  {
    "id": 279,
    "sentence": "I ______ (study) medicine for seven years by graduation day.",
    "verb": "study",
    "answer": "will have been studying",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "I will have been studying (study) medicine for seven years by graduation day."
  },
  {
    "id": 280,
    "sentence": "He ______ (fix) the car when you call him.",
    "verb": "fix",
    "answer": "will be fixing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "when"
    ],
    "vi": "He will be fixing (fix) the car when you call him."
  },
  {
    "id": 281,
    "sentence": "She ______ (feel) much better after the treatment.",
    "verb": "feel",
    "answer": "will be feeling",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "after"
    ],
    "vi": "She will be feeling (feel) much better after the treatment."
  },
  {
    "id": 282,
    "sentence": "She ______ (study) French before she moved to Paris.",
    "verb": "study",
    "answer": "had studied",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "She had studied (study) French before she moved to Paris."
  },
  {
    "id": 283,
    "sentence": "We ______ (have) lunch at a restaurant today.",
    "verb": "have",
    "answer": "are having",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "We are having (have) lunch at a restaurant today."
  },
  {
    "id": 284,
    "sentence": "We ______ (prepare) for the exam for months by the test day.",
    "verb": "prepare",
    "answer": "will have been preparing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "We will have been preparing (prepare) for the exam for months by the test day."
  },
  {
    "id": 285,
    "sentence": "I ______ never ______ (try) sushi before.",
    "verb": "try",
    "answer": "have, tried",
    "blanks": 2,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "never",
      "before"
    ],
    "vi": "I have   tried never have   tried (try) sushi before."
  },
  {
    "id": 286,
    "sentence": "She ______ (wear) the same dress all day.",
    "verb": "wear",
    "answer": "has been wearing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "all day"
    ],
    "vi": "She has been wearing (wear) the same dress all day."
  },
  {
    "id": 287,
    "sentence": "They ______ (catch) the last train.",
    "verb": "catch",
    "answer": "have caught",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "last"
    ],
    "vi": "They have caught (catch) the last train."
  },
  {
    "id": 288,
    "sentence": "She ______ (wait) for the bus for 30 minutes.",
    "verb": "wait",
    "answer": "has been waiting",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "She has been waiting (wait) for the bus for 30 minutes."
  },
  {
    "id": 289,
    "sentence": "We ______ (discuss) this issue for weeks by the time we decide.",
    "verb": "discuss",
    "answer": "will have been discussing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time"
    ],
    "vi": "We will have been discussing (discuss) this issue for weeks by the time we decide."
  },
  {
    "id": 290,
    "sentence": "She ______ (cook) dinner when I arrived.",
    "verb": "cook",
    "answer": "was cooking",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "She was cooking (cook) dinner when I arrived."
  },
  {
    "id": 291,
    "sentence": "She ______ (grow) up in a small village before moving to the city.",
    "verb": "grow",
    "answer": "had grown",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "She had grown (grow) up in a small village before moving to the city."
  },
  {
    "id": 292,
    "sentence": "She always ______ (help) her classmates.",
    "verb": "help",
    "answer": "helps",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "always"
    ],
    "vi": "She always helps (help) her classmates."
  },
  {
    "id": 293,
    "sentence": "I ______ (practise) the guitar when my neighbour complained.",
    "verb": "practise",
    "answer": "was practising",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "I was practising (practise) the guitar when my neighbour complained."
  },
  {
    "id": 294,
    "sentence": "I ______ (listen) to the same song repeatedly for hours.",
    "verb": "listen",
    "answer": "had been listening",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for"
    ],
    "vi": "I had been listening (listen) to the same song repeatedly for hours."
  },
  {
    "id": 295,
    "sentence": "He ______ (keep) the secret for years before telling anyone.",
    "verb": "keep",
    "answer": "had kept",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "He had kept (keep) the secret for years before telling anyone."
  },
  {
    "id": 296,
    "sentence": "She ______ (visit) Singapore twice.",
    "verb": "visit",
    "answer": "has visited",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "She has visited (visit) Singapore twice."
  },
  {
    "id": 297,
    "sentence": "I ______ (not listen) carefully so I missed the information.",
    "verb": "not listen",
    "answer": "was not listening / wasn't listening",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "I was not listening (not listen) carefully so I missed the information."
  },
  {
    "id": 298,
    "sentence": "He ______ (drive) to work this morning.",
    "verb": "drive",
    "answer": "drove",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "He drove (drive) to work this morning."
  },
  {
    "id": 299,
    "sentence": "They ______ (complain) about the noise for weeks before taking action.",
    "verb": "complain",
    "answer": "had been complaining",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "They had been complaining (complain) about the noise for weeks before taking action."
  },
  {
    "id": 300,
    "sentence": "She ______ (practise) yoga every morning for months.",
    "verb": "practise",
    "answer": "has been practising",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for",
      "every",
    ],
    "vi": "She has been practising (practise) yoga every morning for months."
  },
  {
    "id": 301,
    "sentence": "We ______ (invite) all our friends to the party.",
    "verb": "invite",
    "answer": "have invited",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "We have invited (invite) all our friends to the party."
  },
  {
    "id": 302,
    "sentence": "She ______ (finish) her homework last night.",
    "verb": "finish",
    "answer": "finished",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last"
    ],
    "vi": "She finished (finish) her homework last night."
  },
  {
    "id": 303,
    "sentence": "He ______ (wait) patiently for his turn for over an hour.",
    "verb": "wait",
    "answer": "had been waiting",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for"
    ],
    "vi": "He had been waiting (wait) patiently for his turn for over an hour."
  },
  {
    "id": 304,
    "sentence": "She ______ (reply) to all the emails by the end of the day.",
    "verb": "reply",
    "answer": "will have replied",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "She will have replied (reply) to all the emails by the end of the day."
  },
  {
    "id": 305,
    "sentence": "She ______ (cry) for a long time when I found her.",
    "verb": "cry",
    "answer": "had been crying",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "when"
    ],
    "vi": "She had been crying (cry) for a long time when I found her."
  },
  {
    "id": 306,
    "sentence": "He ______ (bring) some snacks to the meeting.",
    "verb": "bring",
    "answer": "will bring",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "He will bring (bring) some snacks to the meeting."
  },
  {
    "id": 307,
    "sentence": "He ______ (not come) to the party.",
    "verb": "not come",
    "answer": "will not come / won't come",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "He will not come (not come) to the party."
  },
  {
    "id": 308,
    "sentence": "I ______ (think) about the decision carefully for days.",
    "verb": "think",
    "answer": "had been thinking",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for"
    ],
    "vi": "I had been thinking (think) about the decision carefully for days."
  },
  {
    "id": 309,
    "sentence": "Peter ______ (work) in a bank.",
    "verb": "work",
    "answer": "works",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Peter works (work) in a bank."
  },
  {
    "id": 310,
    "sentence": "The students ______ (take) an important test now.",
    "verb": "take",
    "answer": "are taking",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "now"
    ],
    "vi": "The students are taking (take) an important test now."
  },
  {
    "id": 311,
    "sentence": "We ______ (travel) for weeks before we reached our destination.",
    "verb": "travel",
    "answer": "had been travelling",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "We had been travelling (travel) for weeks before we reached our destination."
  },
  {
    "id": 312,
    "sentence": "My uncle ______ (own) a small restaurant.",
    "verb": "own",
    "answer": "owns",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "My uncle owns (own) a small restaurant."
  },
  {
    "id": 313,
    "sentence": "He ______ (paint) the landscape for weeks by the exhibition.",
    "verb": "paint",
    "answer": "will have been painting",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "He will have been painting (paint) the landscape for weeks by the exhibition."
  },
  {
    "id": 314,
    "sentence": "Look! It ______ (rain) heavily outside.",
    "verb": "rain",
    "answer": "is raining",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "look!"
    ],
    "vi": "Look! It is raining (rain) heavily outside."
  },
  {
    "id": 315,
    "sentence": "They ______ (not agree) with the decision.",
    "verb": "not agree",
    "answer": "do not agree / don't agree",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "They do not agree (not agree) with the decision."
  },
  {
    "id": 316,
    "sentence": "We always ______ (have) a great time at the beach every summer.",
    "verb": "have",
    "answer": "have",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "always",
      "every summer"
    ],
    "vi": "Chúng tôi luôn có khoảng thời gian tuyệt vời ở bãi biển vào mỗi mùa hè."
  },
  {
    "id": 317,
    "sentence": "I ______ (not understand) this question.",
    "verb": "not understand",
    "answer": "do not understand / don't understand",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "I do not understand (not understand) this question."
  },
  {
    "id": 318,
    "sentence": "I ______ (swim) in the sea last summer.",
    "verb": "swim",
    "answer": "swam",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last"
    ],
    "vi": "I swam (swim) in the sea last summer."
  },
  {
    "id": 319,
    "sentence": "She ______ (work) on the project for six months by the deadline.",
    "verb": "work",
    "answer": "will have been working",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "She will have been working (work) on the project for six months by the deadline."
  },
  {
    "id": 320,
    "sentence": "They ______ (discuss) an important issue right now.",
    "verb": "discuss",
    "answer": "are discussing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "now",
      "right now"
    ],
    "vi": "They are discussing (discuss) an important issue right now."
  },
  {
    "id": 321,
    "sentence": "They ______ (sing) their favourite song.",
    "verb": "sing",
    "answer": "sang",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "They sang (sing) their favourite song."
  },
  {
    "id": 322,
    "sentence": "She ______ (change) a lot since the last time I saw her.",
    "verb": "change",
    "answer": "has changed",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "since",
      "last time"
    ],
    "vi": "She has changed (change) a lot since the last time I saw her."
  },
  {
    "id": 323,
    "sentence": "They ______ (build) three houses this year.",
    "verb": "build",
    "answer": "have built",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "They have built (build) three houses this year."
  },
  {
    "id": 324,
    "sentence": "He ______ (fix) his bike when his friend came.",
    "verb": "fix",
    "answer": "was fixing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "He was fixing (fix) his bike when his friend came."
  },
  {
    "id": 325,
    "sentence": "She ______ (go) to work by bus every day.",
    "verb": "go",
    "answer": "goes",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "every",
      "ever",
      "by"
    ],
    "vi": "She goes (go) to work by bus every day."
  },
  {
    "id": 326,
    "sentence": "We ______ (keep) the secret for a long time.",
    "verb": "keep",
    "answer": "kept",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "We kept (keep) the secret for a long time."
  },
  {
    "id": 327,
    "sentence": "He ______ (become) a qualified doctor by 2028.",
    "verb": "become",
    "answer": "will have become",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "He will have become (become) a qualified doctor by 2028."
  },
  {
    "id": 328,
    "sentence": "They ______ (eat) all the cake by the time we arrived.",
    "verb": "eat",
    "answer": "had eaten",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "by",
      "by the time"
    ],
    "vi": "They had eaten (eat) all the cake by the time we arrived."
  },
  {
    "id": 329,
    "sentence": "She ______ (wait) for the bus for 20 minutes when it finally came.",
    "verb": "wait",
    "answer": "had been waiting",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "when"
    ],
    "vi": "She had been waiting (wait) for the bus for 20 minutes when it finally came."
  },
  {
    "id": 330,
    "sentence": "She ______ (wear) the same style for years by the fashion change.",
    "verb": "wear",
    "answer": "will have been wearing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "She will have been wearing (wear) the same style for years by the fashion change."
  },
  {
    "id": 331,
    "sentence": "She ______ (be) twenty next month.",
    "verb": "be",
    "answer": "will be",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next"
    ],
    "vi": "She will be (be) twenty next month."
  },
  {
    "id": 332,
    "sentence": "He ______ (paint) the walls of his room.",
    "verb": "paint",
    "answer": "is painting",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "He is painting (paint) the walls of his room."
  },
  {
    "id": 333,
    "sentence": "They ______ (build) a new school in this area.",
    "verb": "build",
    "answer": "will build",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "They will build (build) a new school in this area."
  },
  {
    "id": 334,
    "sentence": "We ______ (have) lunch at 12 o'clock.",
    "verb": "have",
    "answer": "have",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "We have (have) lunch at 12 o'clock."
  },
  {
    "id": 335,
    "sentence": "They ______ (argue) over the same point for hours by resolution.",
    "verb": "argue",
    "answer": "will have been arguing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "They will have been arguing (argue) over the same point for hours by resolution."
  },
  {
    "id": 336,
    "sentence": "I ______ (look) for my keys when you called.",
    "verb": "look",
    "answer": "was looking",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "I was looking (look) for my keys when you called."
  },
  {
    "id": 337,
    "sentence": "I ______ (put) the keys on the table.",
    "verb": "put",
    "answer": "have put",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "I have put (put) the keys on the table."
  },
  {
    "id": 338,
    "sentence": "Water ______ (freeze) at 0 degrees Celsius.",
    "verb": "freeze",
    "answer": "freezes",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Nước đóng băng ở 0 độ C."
  },
  {
    "id": 339,
    "sentence": "My best friend ______ (call) me every weekend.",
    "verb": "call",
    "answer": "calls",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "every",
      "ever"
    ],
    "vi": "My best friend calls (call) me every weekend."
  },
  {
    "id": 340,
    "sentence": "He ______ (search) for better opportunities abroad.",
    "verb": "search",
    "answer": "will be searching",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "He will be searching (search) for better opportunities abroad."
  },
  {
    "id": 341,
    "sentence": "He ______ (retire) by the time he is sixty.",
    "verb": "retire",
    "answer": "will have retired",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by",
      "by the time"
    ],
    "vi": "He will have retired (retire) by the time he is sixty."
  },
  {
    "id": 342,
    "sentence": "She ______ (catch) a cold last week.",
    "verb": "catch",
    "answer": "caught",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last"
    ],
    "vi": "She caught (catch) a cold last week."
  },
  {
    "id": 343,
    "sentence": "They ______ (bring) some gifts for us.",
    "verb": "bring",
    "answer": "brought",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "They brought (bring) some gifts for us."
  },
  {
    "id": 344,
    "sentence": "I ______ (exercise) regularly for six months by the competition.",
    "verb": "exercise",
    "answer": "will have been exercising",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "I will have been exercising (exercise) regularly for six months by the competition."
  },
  {
    "id": 345,
    "sentence": "I ______ (not want) any more cake.",
    "verb": "not want",
    "answer": "do not want / don't want",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "I do not want (not want) any more cake."
  },
  {
    "id": 346,
    "sentence": "Dogs ______ (bark) when they see strangers.",
    "verb": "bark",
    "answer": "bark",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "when"
    ],
    "vi": "Dogs bark (bark) when they see strangers."
  },
  {
    "id": 347,
    "sentence": "I ______ (not sleep) when the phone rang.",
    "verb": "not sleep",
    "answer": "was not sleeping / wasn't sleeping",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "I was not sleeping (not sleep) when the phone rang."
  },
  {
    "id": 348,
    "sentence": "He ______ (tell) me the truth about what happened.",
    "verb": "tell",
    "answer": "told",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "He told (tell) me the truth about what happened."
  },
  {
    "id": 349,
    "sentence": "They ______ (argue) about the issue for hours before agreeing.",
    "verb": "argue",
    "answer": "had been arguing",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "They had been arguing (argue) about the issue for hours before agreeing."
  },
  {
    "id": 350,
    "sentence": "We ______ (plan) this wedding for almost a year.",
    "verb": "plan",
    "answer": "have been planning",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "We have been planning (plan) this wedding for almost a year."
  },
  {
    "id": 351,
    "sentence": "He ______ (sit) in that office for thirty years by retirement.",
    "verb": "sit",
    "answer": "will have been sitting",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "He will have been sitting (sit) in that office for thirty years by retirement."
  },
  {
    "id": 352,
    "sentence": "He ______ (work) here for five years.",
    "verb": "work",
    "answer": "has been working",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "He has been working (work) here for five years."
  },
  {
    "id": 353,
    "sentence": "She ______ (grow) the business significantly by next year.",
    "verb": "grow",
    "answer": "will have grown",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by",
      "next"
    ],
    "vi": "She will have grown (grow) the business significantly by next year."
  },
  {
    "id": 354,
    "sentence": "He ______ (write) his report all morning.",
    "verb": "write",
    "answer": "was writing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "all morning"
    ],
    "vi": "He was writing (write) his report all morning."
  },
  {
    "id": 355,
    "sentence": "He ______ (spend) all his money.",
    "verb": "spend",
    "answer": "has spent",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "He has spent (spend) all his money."
  },
  {
    "id": 356,
    "sentence": "He ______ (write) his novel for three years when it was published.",
    "verb": "write",
    "answer": "had been writing",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "when"
    ],
    "vi": "He had been writing (write) his novel for three years when it was published."
  },
  {
    "id": 357,
    "sentence": "They ______ (move) to a new house this month.",
    "verb": "move",
    "answer": "are moving",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "They are moving (move) to a new house this month."
  },
  {
    "id": 358,
    "sentence": "I ______ (hear) the news before you told me.",
    "verb": "hear",
    "answer": "had heard",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "I had heard (hear) the news before you told me."
  },
  {
    "id": 359,
    "sentence": "Listen! Someone ______ (knock) at the door.",
    "verb": "knock",
    "answer": "is knocking",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "listen!"
    ],
    "vi": "Listen! Someone is knocking (knock) at the door."
  },
  {
    "id": 360,
    "sentence": "They ______ (build) a sandcastle on the beach.",
    "verb": "build",
    "answer": "were building",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "They were building (build) a sandcastle on the beach."
  },
  {
    "id": 361,
    "sentence": "He ______ (spend) all his savings by the end of the holiday.",
    "verb": "spend",
    "answer": "will have spent",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "He will have spent (spend) all his savings by the end of the holiday."
  },
  {
    "id": 362,
    "sentence": "I ______ (send) you the documents this afternoon.",
    "verb": "send",
    "answer": "will send",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "after"
    ],
    "vi": "I will send (send) you the documents this afternoon."
  },
  {
    "id": 363,
    "sentence": "Her eyes are red because she ______ (cry) for the past hour.",
    "verb": "cry",
    "answer": "has been crying",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for the past hour"
    ],
    "vi": "Mắt cô ấy đỏ hoe vì cô ấy đã khóc suốt một tiếng qua."
  },
  {
    "id": 364,
    "sentence": "She ______ (write) the report before the deadline.",
    "verb": "write",
    "answer": "had written",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "She had written (write) the report before the deadline."
  },
  {
    "id": 365,
    "sentence": "He ______ (take) the medicine before going to bed.",
    "verb": "take",
    "answer": "had taken",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "He had taken (take) the medicine before going to bed."
  },
  {
    "id": 366,
    "sentence": "They ______ (laugh) at a funny video.",
    "verb": "laugh",
    "answer": "were laughing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "They were laughing (laugh) at a funny video."
  },
  {
    "id": 367,
    "sentence": "We ______ (find) a solution before the problem got worse.",
    "verb": "find",
    "answer": "had found",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "We had found (find) a solution before the problem got worse."
  },
  {
    "id": 368,
    "sentence": "We ______ already ______ (decide) what to do.",
    "verb": "decide",
    "answer": "have, decided",
    "blanks": 2,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "already"
    ],
    "vi": "We have   decided already have   decided (decide) what to do."
  },
  {
    "id": 369,
    "sentence": "She ______ (work) there for five years before she resigned.",
    "verb": "work",
    "answer": "had worked",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "She had worked (work) there for five years before she resigned."
  },
  {
    "id": 370,
    "sentence": "They ______ (win) the championship the previous year.",
    "verb": "win",
    "answer": "had won",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [],
    "vi": "They had won (win) the championship the previous year."
  },
  {
    "id": 371,
    "sentence": "I ______ (study) for three hours.",
    "verb": "study",
    "answer": "have been studying",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "I have been studying (study) for three hours."
  },
  {
    "id": 372,
    "sentence": "She ______ (cook) all day by the time the guests arrive.",
    "verb": "cook",
    "answer": "will have been cooking",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "all day",
      "by",
      "by the time"
    ],
    "vi": "She will have been cooking (cook) all day by the time the guests arrive."
  },
  {
    "id": 373,
    "sentence": "He ______ (search) for a new job for months before finding one.",
    "verb": "search",
    "answer": "had been searching",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "He had been searching (search) for a new job for months before finding one."
  },
  {
    "id": 374,
    "sentence": "I ______ (try) to finish this report before noon.",
    "verb": "try",
    "answer": "am trying",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "before"
    ],
    "vi": "I am trying (try) to finish this report before noon."
  },
  {
    "id": 375,
    "sentence": "He usually ______ (teach) English at a community centre on Saturday mornings.",
    "verb": "teach",
    "answer": "teaches",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "usually",
      "on Saturday mornings"
    ],
    "vi": "Anh ấy thường dạy tiếng Anh tại một trung tâm cộng đồng vào các sáng thứ Bảy."
  },
  {
    "id": 376,
    "sentence": "We ______ (travel) for twelve hours by the time we arrive.",
    "verb": "travel",
    "answer": "will have been travelling",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time"
    ],
    "vi": "We will have been travelling (travel) for twelve hours by the time we arrive."
  },
  {
    "id": 377,
    "sentence": "I ______ (sit) on the beach while you are working.",
    "verb": "sit",
    "answer": "will be sitting",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "while"
    ],
    "vi": "I will be sitting (sit) on the beach while you are working."
  },
  {
    "id": 378,
    "sentence": "My father ______ (fix) the car in the garage.",
    "verb": "fix",
    "answer": "is fixing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "My father is fixing (fix) the car in the garage."
  },
  {
    "id": 379,
    "sentence": "I ______ (hear) this song before.",
    "verb": "hear",
    "answer": "have heard",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "before"
    ],
    "vi": "I have heard (hear) this song before."
  },
  {
    "id": 380,
    "sentence": "She ______ (read) that book three times.",
    "verb": "read",
    "answer": "has read",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "She has read (read) that book three times."
  },
  {
    "id": 381,
    "sentence": "He ______ (teach) at the school for fifteen years before he retired.",
    "verb": "teach",
    "answer": "had been teaching",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "He had been teaching (teach) at the school for fifteen years before he retired."
  },
  {
    "id": 382,
    "sentence": "We ______ (help) the community for a decade by the anniversary.",
    "verb": "help",
    "answer": "will have been helping",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "We will have been helping (help) the community for a decade by the anniversary."
  },
  {
    "id": 383,
    "sentence": "We ______ (sit) at the same table in the canteen every day.",
    "verb": "sit",
    "answer": "sit",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "every day"
    ],
    "vi": "Chúng tôi ngồi cùng một bàn trong căng tin mỗi ngày."
  },
  {
    "id": 384,
    "sentence": "She ______ (change) a lot since the last time I had seen her.",
    "verb": "change",
    "answer": "had changed",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "last",
      "since"
    ],
    "vi": "She had changed (change) a lot since the last time I had seen her."
  },
  {
    "id": 385,
    "sentence": "They ______ (live) in this city since 2015.",
    "verb": "live",
    "answer": "have lived",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "since"
    ],
    "vi": "They have lived (live) in this city since 2015."
  },
  {
    "id": 386,
    "sentence": "She ______ (learn) English for two years.",
    "verb": "learn",
    "answer": "has been learning",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "She has been learning (learn) English for two years."
  },
  {
    "id": 387,
    "sentence": "She ______ (cook) all afternoon for the dinner party.",
    "verb": "cook",
    "answer": "has been cooking",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "all afternoon"
    ],
    "vi": "She has been cooking (cook) all afternoon for the dinner party."
  },
  {
    "id": 388,
    "sentence": "He ______ (look) for a new apartment next month.",
    "verb": "look",
    "answer": "will be looking",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next"
    ],
    "vi": "He will be looking (look) for a new apartment next month."
  },
  {
    "id": 389,
    "sentence": "I always ______ (think) carefully before making an important decision.",
    "verb": "think",
    "answer": "think",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "always"
    ],
    "vi": "Tôi luôn suy nghĩ kỹ trước khi đưa ra một quyết định quan trọng."
  },
  {
    "id": 390,
    "sentence": "He ______ (spend) all his money before the end of the month.",
    "verb": "spend",
    "answer": "had spent",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "He had spent (spend) all his money before the end of the month."
  },
  {
    "id": 391,
    "sentence": "I ______ (forget) to lock the door.",
    "verb": "forget",
    "answer": "forgot",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "I forgot (forget) to lock the door."
  },
  {
    "id": 392,
    "sentence": "I ______ (never / visit) that city before last year.",
    "verb": "never / visit",
    "answer": "had never visited",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "I had never visited (never / visit) that city before last year."
  },
  {
    "id": 393,
    "sentence": "The museum ______ (close) at 5 p.m.",
    "verb": "close",
    "answer": "closes",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "The museum closes (close) at 5 p.m."
  },
  {
    "id": 394,
    "sentence": "He ______ (drive) more carefully since the accident.",
    "verb": "drive",
    "answer": "has driven",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "since"
    ],
    "vi": "He has driven (drive) more carefully since the accident."
  },
  {
    "id": 395,
    "sentence": "She ______ (learn) the language before she started the job.",
    "verb": "learn",
    "answer": "had learned / had learnt",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "She had learned (learn) the language before she started the job."
  },
  {
    "id": 396,
    "sentence": "I usually ______ (get) up at 6:30.",
    "verb": "get",
    "answer": "get",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "usually"
    ],
    "vi": "I usually get (get) up at 6:30."
  },
  {
    "id": 397,
    "sentence": "We ______ (begin) a new chapter in our lives by then.",
    "verb": "begin",
    "answer": "will have begun",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "We will have begun (begin) a new chapter in our lives by then."
  },
  {
    "id": 398,
    "sentence": "She ______ (give) me her phone number.",
    "verb": "give",
    "answer": "gave",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "She gave (give) me her phone number."
  },
  {
    "id": 399,
    "sentence": "They ______ (not decide) yet by the deadline.",
    "verb": "not decide",
    "answer": "will not have decided / won't have decided",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the deadline",
      "yet"
    ],
    "vi": "Họ sẽ chưa quyết định vào hạn chót."
  },
  {
    "id": 400,
    "sentence": "We ______ (sit) in the garden when it started raining.",
    "verb": "sit",
    "answer": "were sitting",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "We were sitting (sit) in the garden when it started raining."
  },
  {
    "id": 401,
    "sentence": "He ______ (teach) at this school for ten years.",
    "verb": "teach",
    "answer": "has been teaching",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "He has been teaching (teach) at this school for ten years."
  },
  {
    "id": 402,
    "sentence": "She ______ (write) an email while I was talking to her.",
    "verb": "write",
    "answer": "was writing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "while"
    ],
    "vi": "She was writing (write) an email while I was talking to her."
  },
  {
    "id": 403,
    "sentence": "He ______ (probably / pass) the exam.",
    "verb": "probably / pass",
    "answer": "will probably pass",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "He will probably pass (probably / pass) the exam."
  },
  {
    "id": 404,
    "sentence": "We ______ (wait) for nearly an hour when the train arrived.",
    "verb": "wait",
    "answer": "had been waiting",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "when"
    ],
    "vi": "We had been waiting (wait) for nearly an hour when the train arrived."
  },
  {
    "id": 405,
    "sentence": "I ______ (study) hard for the final exam.",
    "verb": "study",
    "answer": "have been studying",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "I have been studying (study) hard for the final exam."
  },
  {
    "id": 406,
    "sentence": "She ______ (make) a delicious cake.",
    "verb": "make",
    "answer": "has made",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "She has made (make) a delicious cake."
  },
  {
    "id": 407,
    "sentence": "We ______ (discuss) the problem for hours before we found a solution.",
    "verb": "discuss",
    "answer": "had been discussing",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "We had been discussing (discuss) the problem for hours before we found a solution."
  },
  {
    "id": 408,
    "sentence": "We ______ (help) you with the project.",
    "verb": "help",
    "answer": "will help",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "We will help (help) you with the project."
  },
  {
    "id": 409,
    "sentence": "I ______ (feel) unwell for days before I saw a doctor.",
    "verb": "feel",
    "answer": "had been feeling",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "I had been feeling (feel) unwell for days before I saw a doctor."
  },
  {
    "id": 410,
    "sentence": "They ______ (renovate) the building for over a year by the opening.",
    "verb": "renovate",
    "answer": "will have been renovating",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "They will have been renovating (renovate) the building for over a year by the opening."
  },
  {
    "id": 411,
    "sentence": "Birds ______ (fly) south in winter.",
    "verb": "fly",
    "answer": "fly",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Birds fly (fly) south in winter."
  },
  {
    "id": 412,
    "sentence": "She ______ (write) her novel for four years by publication.",
    "verb": "write",
    "answer": "will have been writing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "She will have been writing (write) her novel for four years by publication."
  },
  {
    "id": 413,
    "sentence": "We ______ (play) football on Sundays.",
    "verb": "play",
    "answer": "play",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "We play (play) football on Sundays."
  },
  {
    "id": 414,
    "sentence": "I ______ (try) to contact him for days before he finally replied.",
    "verb": "try",
    "answer": "had been trying",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "I had been trying (try) to contact him for days before he finally replied."
  },
  {
    "id": 415,
    "sentence": "He ______ (speak) at the conference at 10 a.m.",
    "verb": "speak",
    "answer": "will be speaking",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "He will be speaking (speak) at the conference at 10 a.m."
  },
  {
    "id": 416,
    "sentence": "She ______ (cook) dinner when we arrive.",
    "verb": "cook",
    "answer": "will be cooking",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "when"
    ],
    "vi": "She will be cooking (cook) dinner when we arrive."
  },
  {
    "id": 417,
    "sentence": "They ______ (save) money to buy a house.",
    "verb": "save",
    "answer": "have been saving",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "They have been saving (save) money to buy a house."
  },
  {
    "id": 418,
    "sentence": "We ______ (prepare) everything carefully before the guests arrived.",
    "verb": "prepare",
    "answer": "had prepared",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "We had prepared (prepare) everything carefully before the guests arrived."
  },
  {
    "id": 419,
    "sentence": "She ______ (shop) at the mall when she met her old friend.",
    "verb": "shop",
    "answer": "was shopping",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "She was shopping (shop) at the mall when she met her old friend."
  },
  {
    "id": 420,
    "sentence": "She ______ (wear) a red dress at the party.",
    "verb": "wear",
    "answer": "was wearing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "She was wearing (wear) a red dress at the party."
  },
  {
    "id": 421,
    "sentence": "We ______ (work) together on this report since Monday.",
    "verb": "work",
    "answer": "have been working",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since"
    ],
    "vi": "We have been working (work) together on this report since Monday."
  },
  {
    "id": 422,
    "sentence": "She ______ (not feel) well this morning.",
    "verb": "not feel",
    "answer": "is not feeling / isn't feeling",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "She is not feeling (not feel) well this morning."
  },
  {
    "id": 423,
    "sentence": "They ______ (argue) about money again.",
    "verb": "argue",
    "answer": "have been arguing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "They have been arguing (argue) about money again."
  },
  {
    "id": 424,
    "sentence": "He ______ (not reply) to my email yet.",
    "verb": "not reply",
    "answer": "has not replied / hasn't replied",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "yet"
    ],
    "vi": "He has not replied (not reply) to my email yet."
  },
  {
    "id": 425,
    "sentence": "I ______ (wait) outside while you are in the interview.",
    "verb": "wait",
    "answer": "will be waiting",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "while"
    ],
    "vi": "I will be waiting (wait) outside while you are in the interview."
  },
  {
    "id": 426,
    "sentence": "He ______ (drive) for six hours without a break.",
    "verb": "drive",
    "answer": "has been driving",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "He has been driving (drive) for six hours without a break."
  },
  {
    "id": 427,
    "sentence": "He ______ (practise) the piano at the moment.",
    "verb": "practise",
    "answer": "is practising",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "at the moment"
    ],
    "vi": "He is practising (practise) the piano at the moment."
  },
  {
    "id": 428,
    "sentence": "He ______ (fix) cars for twenty years by the time he retires.",
    "verb": "fix",
    "answer": "will have been fixing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "He will have been fixing (fix) cars for twenty years by the time he retires."
  },
  {
    "id": 429,
    "sentence": "They ______ (publish) the book next year.",
    "verb": "publish",
    "answer": "will publish",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next"
    ],
    "vi": "They will publish (publish) the book next year."
  },
  {
    "id": 430,
    "sentence": "I ______ (finish) my homework.",
    "verb": "finish",
    "answer": "have finished",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "I have finished (finish) my homework."
  },
  {
    "id": 431,
    "sentence": "By the end of the training course, I ______ (gain) enough confidence to give presentations.",
    "verb": "gain",
    "answer": "will have gained",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the end of"
    ],
    "vi": "Đến cuối khóa đào tạo, tôi sẽ đã có đủ tự tin để thuyết trình."
  },
  {
    "id": 432,
    "sentence": "We ______ (prepare) for the exam for months before taking it.",
    "verb": "prepare",
    "answer": "had been preparing",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for months",
      "for",
      "before"
    ],
    "vi": "We had been preparing (prepare) for the exam for months before taking it."
  },
  {
    "id": 433,
    "sentence": "The wind ______ (blow) very strongly today.",
    "verb": "blow",
    "answer": "is blowing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "The wind is blowing (blow) very strongly today."
  },
  {
    "id": 434,
    "sentence": "They ______ (move) into their new house next week.",
    "verb": "move",
    "answer": "will be moving",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next"
    ],
    "vi": "They will be moving (move) into their new house next week."
  },
  {
    "id": 435,
    "sentence": "She ______ (feel) unwell for days before she saw a doctor.",
    "verb": "feel",
    "answer": "had felt",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "She had felt (feel) unwell for days before she saw a doctor."
  },
  {
    "id": 436,
    "sentence": "She ______ (work) from home this week.",
    "verb": "work",
    "answer": "is working",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "She is working (work) from home this week."
  },
  {
    "id": 437,
    "sentence": "They ______ already ______ (eat) lunch.",
    "verb": "eat",
    "answer": "have, eaten",
    "blanks": 2,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "already"
    ],
    "vi": "They have   eaten already have   eaten (eat) lunch."
  },
  {
    "id": 438,
    "sentence": "This time tomorrow I ______ (fly) to Paris.",
    "verb": "fly",
    "answer": "will be flying",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "tomorrow",
      "this time"
    ],
    "vi": "This time tomorrow I will be flying (fly) to Paris."
  },
  {
    "id": 439,
    "sentence": "I ______ (read) all the books on the list by the end of the year.",
    "verb": "read",
    "answer": "will have read",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "I will have read (read) all the books on the list by the end of the year."
  },
  {
    "id": 440,
    "sentence": "I ______ (wear) a blue shirt to the interview.",
    "verb": "wear",
    "answer": "wore",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "I wore (wear) a blue shirt to the interview."
  },
  {
    "id": 441,
    "sentence": "The bus ______ (arrive) at 8 a.m. every day.",
    "verb": "arrive",
    "answer": "arrives",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "every"
    ],
    "vi": "Xe buýt đến lúc 8 giờ sáng mỗi ngày."
  },
  {
    "id": 442,
    "sentence": "He ______ (search) for a new job recently.",
    "verb": "search",
    "answer": "has been searching",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "recently"
    ],
    "vi": "He has been searching (search) for a new job recently."
  },
  {
    "id": 443,
    "sentence": "We ______ (plan) the event for almost a year.",
    "verb": "plan",
    "answer": "had been planning",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for"
    ],
    "vi": "We had been planning (plan) the event for almost a year."
  },
  {
    "id": 444,
    "sentence": "They ______ (stand) outside in the cold for a long time.",
    "verb": "stand",
    "answer": "were standing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "They were standing (stand) outside in the cold for a long time."
  },
  {
    "id": 445,
    "sentence": "He ______ (know) the answer immediately.",
    "verb": "know",
    "answer": "knew",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "now"
    ],
    "vi": "He knew (know) the answer immediately."
  },
  {
    "id": 446,
    "sentence": "They ______ (work) on the project for months before they finished it.",
    "verb": "work",
    "answer": "had been working",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for months",
      "for",
      "before"
    ],
    "vi": "They had been working (work) on the project for months before they finished it."
  },
  {
    "id": 447,
    "sentence": "She ______ (write) emails all morning before the meeting started.",
    "verb": "write",
    "answer": "had been writing",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before",
      "all morning"
    ],
    "vi": "She had been writing (write) emails all morning before the meeting started."
  },
  {
    "id": 448,
    "sentence": "We ______ (complete) the renovation by next spring.",
    "verb": "complete",
    "answer": "will have completed",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by",
      "next"
    ],
    "vi": "We will have completed (complete) the renovation by next spring."
  },
  {
    "id": 449,
    "sentence": "She ______ (learn) English for two years before she went abroad.",
    "verb": "learn",
    "answer": "had been learning",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "She had been learning (learn) English for two years before she went abroad."
  },
  {
    "id": 450,
    "sentence": "We ______ (talk) for over an hour when the call dropped.",
    "verb": "talk",
    "answer": "had been talking",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for over",
      "for",
      "when"
    ],
    "vi": "We had been talking (talk) for over an hour when the call dropped."
  },
  {
    "id": 451,
    "sentence": "He ______ (not see) that film before.",
    "verb": "not see",
    "answer": "had not seen / hadn't seen",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "He had not seen (not see) that film before."
  },
  {
    "id": 452,
    "sentence": "They ______ (live) near the park.",
    "verb": "live",
    "answer": "live",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "They live (live) near the park."
  },
  {
    "id": 453,
    "sentence": "I ______ (learn) new skills continuously for a decade by then.",
    "verb": "learn",
    "answer": "will have been learning",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by",
      "for"
    ],
    "vi": "I will have been learning (learn) new skills continuously for a decade by then."
  },
  {
    "id": 454,
    "sentence": "We ______ (find) a permanent solution by then.",
    "verb": "find",
    "answer": "will have found",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "We will have found (find) a permanent solution by then."
  },
  {
    "id": 455,
    "sentence": "They ______ (renovate) the house for the next few months.",
    "verb": "renovate",
    "answer": "will be renovating",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next"
    ],
    "vi": "They will be renovating (renovate) the house for the next few months."
  },
  {
    "id": 456,
    "sentence": "I ______ (think) about the answer carefully.",
    "verb": "think",
    "answer": "am thinking",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "I am thinking (think) about the answer carefully."
  },
  {
    "id": 457,
    "sentence": "She ______ (work) on the report for weeks before submitting it.",
    "verb": "work",
    "answer": "had been working",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "She had been working (work) on the report for weeks before submitting it."
  },
  {
    "id": 458,
    "sentence": "He ______ (read) the newspaper every evening.",
    "verb": "read",
    "answer": "reads",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "every",
      "ever"
    ],
    "vi": "Anh ấy đọc báo mỗi buổi tối."
  },
  {
    "id": 459,
    "sentence": "Why ______ the baby ______ (cry)?",
    "verb": "cry",
    "answer": "is, crying",
    "blanks": 2,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Why is   crying the baby is   crying (cry)?"
  },
  {
    "id": 460,
    "sentence": "They ______ (sell) their old car last week.",
    "verb": "sell",
    "answer": "sold",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last"
    ],
    "vi": "They sold (sell) their old car last week."
  },
  {
    "id": 461,
    "sentence": "She ______ (write) a letter to her friend.",
    "verb": "write",
    "answer": "wrote",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "She wrote (write) a letter to her friend."
  },
  {
    "id": 462,
    "sentence": "They ______ (sell) the house before we made an offer.",
    "verb": "sell",
    "answer": "had sold",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "They had sold (sell) the house before we made an offer."
  },
  {
    "id": 463,
    "sentence": "The workers ______ (repair) the road outside.",
    "verb": "repair",
    "answer": "are repairing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "The workers are repairing (repair) the road outside."
  },
  {
    "id": 464,
    "sentence": "They ______ (argue) about the same issue again.",
    "verb": "argue",
    "answer": "will be arguing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "They will be arguing (argue) about the same issue again."
  },
  {
    "id": 465,
    "sentence": "They ______ (not meet) before the conference.",
    "verb": "not meet",
    "answer": "had not met / hadn't met",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "They had not met (not meet) before the conference."
  },
  {
    "id": 466,
    "sentence": "We ______ (catch) up with all the work by Monday.",
    "verb": "catch",
    "answer": "will have caught",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "We will have caught (catch) up with all the work by Monday."
  },
  {
    "id": 467,
    "sentence": "He ______ (not work) today. He is on holiday.",
    "verb": "not work",
    "answer": "is not working / isn't working",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "He is not working (not work) today. He is on holiday."
  },
  {
    "id": 468,
    "sentence": "They ______ (cross) the street when the car appeared.",
    "verb": "cross",
    "answer": "were crossing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "They were crossing (cross) the street when the car appeared."
  },
  {
    "id": 469,
    "sentence": "We ______ (speak) to the manager yesterday.",
    "verb": "speak",
    "answer": "spoke",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "yesterday"
    ],
    "vi": "We spoke (speak) to the manager yesterday."
  },
  {
    "id": 470,
    "sentence": "We ______ (plan) this trip for almost a year by the departure date.",
    "verb": "plan",
    "answer": "will have been planning",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by",
      "for"
    ],
    "vi": "We will have been planning (plan) this trip for almost a year by the departure date."
  },
  {
    "id": 471,
    "sentence": "I ______ (read) this series for a year by the time I finish it.",
    "verb": "read",
    "answer": "will have been reading",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by",
      "for",
      "by the time"
    ],
    "vi": "I will have been reading (read) this series for a year by the time I finish it."
  },
  {
    "id": 472,
    "sentence": "We ______ (celebrate) this tradition for generations by the next festival.",
    "verb": "celebrate",
    "answer": "will have been celebrating",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by",
      "for",
      "next"
    ],
    "vi": "We will have been celebrating (celebrate) this tradition for generations by the next festival."
  },
  {
    "id": 473,
    "sentence": "She ______ (cook) dinner for us tonight.",
    "verb": "cook",
    "answer": "will cook",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "She will cook (cook) dinner for us tonight."
  },
  {
    "id": 474,
    "sentence": "I ______ (wait) for you outside.",
    "verb": "wait",
    "answer": "will wait",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "I will wait (wait) for you outside."
  },
  {
    "id": 475,
    "sentence": "He ______ (drive) home when it started to rain.",
    "verb": "drive",
    "answer": "was driving",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "He was driving (drive) home when it started to rain."
  },
  {
    "id": 476,
    "sentence": "I ______ (put) the documents on your desk.",
    "verb": "put",
    "answer": "put",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "I put (put) the documents on your desk."
  },
  {
    "id": 477,
    "sentence": "They ______ (keep) the records carefully for years by the audit.",
    "verb": "keep",
    "answer": "will have been keeping",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "for years",
      "by",
      "for"
    ],
    "vi": "They will have been keeping (keep) the records carefully for years by the audit."
  },
  {
    "id": 478,
    "sentence": "We ______ (travel) around Europe last summer.",
    "verb": "travel",
    "answer": "were travelling",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "last"
    ],
    "vi": "We were travelling (travel) around Europe last summer."
  },
  {
    "id": 479,
    "sentence": "They ______ (not change) their minds easily.",
    "verb": "not change",
    "answer": "will not change / won't change",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "They will not change (not change) their minds easily."
  },
  {
    "id": 480,
    "sentence": "She ______ (cross) continents for months by the end of her journey.",
    "verb": "cross",
    "answer": "will have been crossing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by",
      "for",
      "for months"
    ],
    "vi": "She will have been crossing (cross) continents for months by the end of her journey."
  },
  {
    "id": 481,
    "sentence": "I ______ (wait) for this opportunity for years.",
    "verb": "wait",
    "answer": "have been waiting",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for years",
      "for"
    ],
    "vi": "I have been waiting (wait) for this opportunity for years."
  },
  {
    "id": 482,
    "sentence": "By next month I ______ (work) here for five years.",
    "verb": "work",
    "answer": "will have been working",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by",
      "for",
      "next"
    ],
    "vi": "By next month I will have been working (work) here for five years."
  },
  {
    "id": 483,
    "sentence": "They ______ (live) abroad for a decade before returning home.",
    "verb": "live",
    "answer": "had been living",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "They had been living (live) abroad for a decade before returning home."
  },
  {
    "id": 484,
    "sentence": "She ______ (teach) a class when the fire alarm went off.",
    "verb": "teach",
    "answer": "was teaching",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "She was teaching (teach) a class when the fire alarm went off."
  },
  {
    "id": 485,
    "sentence": "She ______ (learn) a lot from this experience.",
    "verb": "learn",
    "answer": "has learned / has learnt",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "She has learned (learn) a lot from this experience."
  },
  {
    "id": 486,
    "sentence": "I ______ (study) for three hours when she called.",
    "verb": "study",
    "answer": "had been studying",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "when"
    ],
    "vi": "I had been studying (study) for three hours when she called."
  },
  {
    "id": 487,
    "sentence": "She ______ (help) her mother in the kitchen.",
    "verb": "help",
    "answer": "was helping",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "She was helping (help) her mother in the kitchen."
  },
  {
    "id": 488,
    "sentence": "They ______ (hear) a strange noise outside.",
    "verb": "hear",
    "answer": "heard",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "They heard (hear) a strange noise outside."
  },
  {
    "id": 489,
    "sentence": "We ______ (begin) a new chapter in our lives.",
    "verb": "begin",
    "answer": "have begun",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "We have begun (begin) a new chapter in our lives."
  },
  {
    "id": 490,
    "sentence": "He ______ (run) in the marathon this time next month.",
    "verb": "run",
    "answer": "will be running",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next",
      "this time"
    ],
    "vi": "He will be running (run) in the marathon this time next month."
  },
  {
    "id": 491,
    "sentence": "He ______ (return) the book tomorrow.",
    "verb": "return",
    "answer": "will return",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "tomorrow"
    ],
    "vi": "He will return (return) the book tomorrow."
  },
  {
    "id": 492,
    "sentence": "They ______ (not like) spicy food.",
    "verb": "not like",
    "answer": "do not like / don't like",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "They do not like (not like) spicy food."
  },
  {
    "id": 493,
    "sentence": "They ______ (play) tennis since lunchtime.",
    "verb": "play",
    "answer": "have been playing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since"
    ],
    "vi": "They have been playing (play) tennis since lunchtime."
  },
  {
    "id": 494,
    "sentence": "He ______ (speak) at more than fifty conferences by next year.",
    "verb": "speak",
    "answer": "will have spoken",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by",
      "next"
    ],
    "vi": "He will have spoken (speak) at more than fifty conferences by next year."
  },
  {
    "id": 495,
    "sentence": "I ______ (break) my phone so I couldn't call anyone.",
    "verb": "break",
    "answer": "had broken",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [],
    "vi": "I had broken (break) my phone so I couldn't call anyone."
  },
  {
    "id": 496,
    "sentence": "I ______ (paint) the wall when the brush broke.",
    "verb": "paint",
    "answer": "was painting",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "I was painting (paint) the wall when the brush broke."
  },
  {
    "id": 497,
    "sentence": "He ______ (hurt) his leg while playing football.",
    "verb": "hurt",
    "answer": "has hurt",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "while"
    ],
    "vi": "He has hurt (hurt) his leg while playing football."
  },
  {
    "id": 498,
    "sentence": "By the time the project ends, we ______ (achieve) all of our main goals.",
    "verb": "achieve",
    "answer": "will have achieved",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the time"
    ],
    "vi": "Đến khi dự án kết thúc, chúng tôi sẽ đã đạt được tất cả các mục tiêu chính."
  },
  {
    "id": 499,
    "sentence": "We ______ (support) each other through difficulties for a lifetime by then.",
    "verb": "support",
    "answer": "will have been supporting",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by",
      "for"
    ],
    "vi": "We will have been supporting (support) each other through difficulties for a lifetime by then."
  },
  {
    "id": 500,
    "sentence": "He ______ (become) very successful before he turned thirty.",
    "verb": "become",
    "answer": "had become",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Anh ấy đã trở nên rất thành công trước khi bước sang tuổi ba mươi."
  },
  {
    "id": 501,
    "sentence": "We ______ (enjoy) our time together for years by the reunion.",
    "verb": "enjoy",
    "answer": "will have been enjoying",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "for years",
      "by",
      "for"
    ],
    "vi": "Đến thời điểm họp mặt, chúng tôi đã có nhiều năm tận hưởng khoảng thời gian bên nhau."
  },
  {
    "id": 502,
    "sentence": "He ______ (work) at the company for twenty years by then.",
    "verb": "work",
    "answer": "will have worked",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by",
      "for"
    ],
    "vi": "Đến lúc đó, ông ấy sẽ làm việc tại công ty được hai mươi năm."
  },
  {
    "id": 503,
    "sentence": "He ______ (drive) more than 100,000 kilometres by then.",
    "verb": "drive",
    "answer": "will have driven",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "Đến lúc đó, anh ấy sẽ lái xe được hơn 100.000 km."
  },
  {
    "id": 504,
    "sentence": "He ______ (retire) in five years.",
    "verb": "retire",
    "answer": "will retire",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Ông ấy sẽ nghỉ hưu trong năm năm nữa."
  },
  {
    "id": 505,
    "sentence": "We ______ (stand) in the queue for a long time before entering.",
    "verb": "stand",
    "answer": "had been standing",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Chúng tôi đã đứng xếp hàng một thời gian dài trước khi bước vào."
  },
  {
    "id": 506,
    "sentence": "He ______ (look) for his keys all morning.",
    "verb": "look",
    "answer": "has been looking",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for",
      "all morning"
    ],
    "vi": "Anh ấy đã tìm chìa khóa của mình suốt cả buổi sáng."
  },
  {
    "id": 507,
    "sentence": "I ______ (try) my best to help you.",
    "verb": "try",
    "answer": "will try",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Tôi sẽ cố gắng hết sức để giúp bạn."
  },
  {
    "id": 508,
    "sentence": "He ______ (lose) his keys again.",
    "verb": "lose",
    "answer": "has lost",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Anh ấy lại làm mất chìa khóa rồi."
  },
  {
    "id": 509,
    "sentence": "They ______ (not finish) the project yet.",
    "verb": "not finish",
    "answer": "have not finished / haven't finished",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "yet"
    ],
    "vi": "Họ vẫn chưa hoàn thành dự án."
  },
  {
    "id": 510,
    "sentence": "He ______ (complete) the course by the end of this month.",
    "verb": "complete",
    "answer": "will have completed",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by"
    ],
    "vi": "Anh ấy sẽ hoàn thành khóa học vào cuối tháng này."
  },
  {
    "id": 511,
    "sentence": "He ______ (drive) to work at the moment.",
    "verb": "drive",
    "answer": "is driving",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "at the moment"
    ],
    "vi": "Anh ấy đang lái xe đi làm vào lúc này."
  },
  {
    "id": 512,
    "sentence": "Look! The engineers ______ (install) the new solar panels on the roof.",
    "verb": "install",
    "answer": "are installing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "Look!"
    ],
    "vi": "Nhìn kìa! Các kỹ sư đang lắp đặt tấm pin năng lượng mặt trời mới trên mái nhà."
  },
  {
    "id": 513,
    "sentence": "He ______ (prepare) everything carefully before the event.",
    "verb": "prepare",
    "answer": "will have prepared",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "before"
    ],
    "vi": "Anh ấy sẽ chuẩn bị mọi thứ một cách cẩn thận trước sự kiện."
  },
  {
    "id": 514,
    "sentence": "He ______ (live) in London by this time next year.",
    "verb": "live",
    "answer": "will be living",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "by",
      "next",
      "this time"
    ],
    "vi": "Vào thời điểm này năm tới, anh ấy sẽ đang sống ở London."
  },
  {
    "id": 515,
    "sentence": "He ______ (fix) the car since early this morning.",
    "verb": "fix",
    "answer": "has been fixing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since"
    ],
    "vi": "Anh ấy đã sửa chiếc xe từ sáng sớm nay."
  },
  {
    "id": 516,
    "sentence": "They ______ (buy) a new car recently.",
    "verb": "buy",
    "answer": "have bought",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "recently"
    ],
    "vi": "Gần đây họ đã mua một chiếc xe hơi mới."
  },
  {
    "id": 517,
    "sentence": "He ______ (drink) too much coffee yesterday.",
    "verb": "drink",
    "answer": "drank",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "yesterday"
    ],
    "vi": "Anh ấy đã uống quá nhiều cà phê vào ngày hôm qua."
  },
  {
    "id": 518,
    "sentence": "We ______ (draw) a beautiful picture.",
    "verb": "draw",
    "answer": "drew",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Chúng tôi đã vẽ một bức tranh tuyệt đẹp."
  },
  {
    "id": 519,
    "sentence": "They ______ (paint) the house for three days.",
    "verb": "paint",
    "answer": "have been painting",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Họ đã sơn ngôi nhà được ba ngày rồi."
  },
  {
    "id": 520,
    "sentence": "We ______ (stand) in a long queue if we arrive late.",
    "verb": "stand",
    "answer": "will be standing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "Chúng ta sẽ phải đứng trong một hàng dài nếu đến muộn."
  },
  {
    "id": 521,
    "sentence": "They ______ (build) that bridge for six months.",
    "verb": "build",
    "answer": "have been building",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Họ đã xây dựng cây cầu đó được sáu tháng rồi."
  },
  {
    "id": 522,
    "sentence": "They ______ (win) the match easily.",
    "verb": "win",
    "answer": "won",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Họ đã thắng trận đấu một cách dễ dàng."
  },
  {
    "id": 523,
    "sentence": "We ______ (not meet) him before.",
    "verb": "not meet",
    "answer": "have not met / haven't met",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "before"
    ],
    "vi": "Chúng tôi chưa từng gặp anh ấy trước đây."
  },
  {
    "id": 524,
    "sentence": "She ______ (run) five kilometres this morning.",
    "verb": "run",
    "answer": "ran",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Sáng nay cô ấy đã chạy năm ki-lô-mét."
  },
  {
    "id": 525,
    "sentence": "She ______ (finish) the report by Friday.",
    "verb": "finish",
    "answer": "will finish",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "by"
    ],
    "vi": "Cô ấy sẽ hoàn thành bản báo cáo trước thứ Sáu."
  },
  {
    "id": 526,
    "sentence": "She ______ (cook) dinner for the whole family.",
    "verb": "cook",
    "answer": "is cooking",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Cô ấy đang nấu bữa tối cho cả gia đình."
  },
  {
    "id": 527,
    "sentence": "I ______ (read) this book since last week.",
    "verb": "read",
    "answer": "have been reading",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since",
      "last week"
    ],
    "vi": "Tôi đã đọc cuốn sách này từ tuần trước."
  },
  {
    "id": 528,
    "sentence": "I ______ (try) to contact him for days by the time he replies.",
    "verb": "try",
    "answer": "will have been trying",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time"
    ],
    "vi": "Đến lúc anh ấy trả lời, tôi đã cố gắng liên lạc với anh ấy suốt nhiều ngày rồi."
  },
  {
    "id": 529,
    "sentence": "By next year, the community ______ (restore) the ancient temple.",
    "verb": "restore",
    "answer": "will have restored",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by next year"
    ],
    "vi": "Đến năm sau, cộng đồng sẽ đã trùng tu xong ngôi đền cổ."
  },
  {
    "id": 530,
    "sentence": "He ______ (reply) to all the emails before leaving the office.",
    "verb": "reply",
    "answer": "had replied",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Anh ấy đã trả lời tất cả các email trước khi rời văn phòng."
  },
  {
    "id": 531,
    "sentence": "Why ______ he ______ (wear) a suit today?",
    "verb": "wear",
    "answer": "is, wearing",
    "blanks": 2,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Tại sao hôm nay anh ấy lại mặc một bộ vest?"
  },
  {
    "id": 532,
    "sentence": "They ______ (solve) the problem soon.",
    "verb": "solve",
    "answer": "will solve",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "soon"
    ],
    "vi": "Họ sẽ sớm giải quyết vấn đề đó."
  },
  {
    "id": 533,
    "sentence": "They ______ (build) a new bridge near my house.",
    "verb": "build",
    "answer": "are building",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Họ đang xây một cây cầu mới gần nhà tôi."
  },
  {
    "id": 534,
    "sentence": "We ______ (invite) everyone before we realised the venue was too small.",
    "verb": "invite",
    "answer": "had invited",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Chúng tôi đã mời mọi người trước khi nhận ra địa điểm quá nhỏ."
  },
  {
    "id": 535,
    "sentence": "He ______ (hurt) his leg so he couldn't play.",
    "verb": "hurt",
    "answer": "had hurt",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [],
    "vi": "Anh ấy đã bị thương ở chân nên không thể thi đấu."
  },
  {
    "id": 536,
    "sentence": "I ______ (put) the documents in the wrong folder.",
    "verb": "put",
    "answer": "had put",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [],
    "vi": "Tôi đã đặt các tài liệu vào sai thư mục."
  },
  {
    "id": 537,
    "sentence": "I think it ______ (rain) later.",
    "verb": "rain",
    "answer": "will rain",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Tôi nghĩ lát nữa trời sẽ mưa."
  },
  {
    "id": 538,
    "sentence": "He ______ (try) to improve his English skills.",
    "verb": "try",
    "answer": "has been trying",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Anh ấy đã và đang cố gắng cải thiện các kỹ năng tiếng Anh của mình."
  },
  {
    "id": 539,
    "sentence": "I ______ (put) everything in order before the guests arrive.",
    "verb": "put",
    "answer": "will have put",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "before"
    ],
    "vi": "Tôi sẽ sắp xếp mọi thứ đâu vào đấy trước khi khách đến."
  },
  {
    "id": 540,
    "sentence": "We ______ (organise) a surprise party for her.",
    "verb": "organise",
    "answer": "will organise / will organize",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Chúng tôi sẽ tổ chức một bữa tiệc bất ngờ cho cô ấy."
  },
  {
    "id": 541,
    "sentence": "They ______ (save) money for a house for five years by next year.",
    "verb": "save",
    "answer": "will have been saving",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by next year"
    ],
    "vi": "Đến năm tới, họ sẽ tiết kiệm tiền mua nhà được năm năm rồi."
  },
  {
    "id": 542,
    "sentence": "She ______ (wear) my jacket today.",
    "verb": "wear",
    "answer": "is wearing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Hôm nay cô ấy đang mặc chiếc áo khoác của tôi."
  },
  {
    "id": 543,
    "sentence": "She ______ (call) me three times yesterday.",
    "verb": "call",
    "answer": "called",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "yesterday"
    ],
    "vi": "Cô ấy đã gọi cho tôi ba lần vào ngày hôm qua."
  },
  {
    "id": 544,
    "sentence": "I ______ (write) an email at the moment.",
    "verb": "write",
    "answer": "am writing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "at the moment"
    ],
    "vi": "Tôi đang viết một email vào lúc này."
  },
  {
    "id": 545,
    "sentence": "They ______ (build) the bridge for two years by the completion date.",
    "verb": "build",
    "answer": "will have been building",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by",
      "for"
    ],
    "vi": "Đến ngày hoàn thành, họ sẽ xây dựng cây cầu đó được hai năm."
  },
  {
    "id": 546,
    "sentence": "He ______ (speak) at the conference next month.",
    "verb": "speak",
    "answer": "will speak",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next"
    ],
    "vi": "Anh ấy sẽ phát biểu tại hội nghị vào tháng tới."
  },
  {
    "id": 547,
    "sentence": "I ______ (wait) for the right moment for years by the time it arrives.",
    "verb": "wait",
    "answer": "will have been waiting",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "for",
      "by the time"
    ],
    "vi": "Đến khi thời điểm thích hợp xuất hiện, tôi đã chờ đợi nó suốt nhiều năm rồi."
  },
  {
    "id": 548,
    "sentence": "The children ______ (run) across the field.",
    "verb": "run",
    "answer": "are running",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Những đứa trẻ đang chạy băng qua cánh đồng."
  },
  {
    "id": 549,
    "sentence": "The company ______ (hire) new employees this month.",
    "verb": "hire",
    "answer": "is hiring",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Công ty đang tuyển dụng nhân viên mới trong tháng này."
  },
  {
    "id": 550,
    "sentence": "They ______ (paint) the house for days before they completed it.",
    "verb": "paint",
    "answer": "had been painting",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Họ đã sơn ngôi nhà trong nhiều ngày trước khi hoàn thành nó."
  },
  {
    "id": 551,
    "sentence": "We ______ (not decide) yet where to go on holiday.",
    "verb": "not decide",
    "answer": "have not decided / haven't decided",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "yet"
    ],
    "vi": "Chúng tôi vẫn chưa quyết định sẽ đi đâu vào kỳ nghỉ."
  },
  {
    "id": 552,
    "sentence": "He ______ (try) to improve his skills for a long time.",
    "verb": "try",
    "answer": "had been trying",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for"
    ],
    "vi": "Anh ấy đã cố gắng cải thiện các kỹ năng của mình trong một thời gian dài."
  },
  {
    "id": 553,
    "sentence": "He ______ (dream) about his future career.",
    "verb": "dream",
    "answer": "will be dreaming",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "Anh ấy sẽ mơ về sự nghiệp tương lai của mình."
  },
  {
    "id": 554,
    "sentence": "I ______ (lend) you some money if you need it.",
    "verb": "lend",
    "answer": "will lend",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Tôi sẽ cho bạn vay một ít tiền nếu bạn cần."
  },
  {
    "id": 555,
    "sentence": "Look! The birds ______ (fly) south.",
    "verb": "fly",
    "answer": "are flying",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "look!"
    ],
    "vi": "Nhìn kìa! Những chú chim đang bay về phương nam."
  },
  {
    "id": 556,
    "sentence": "We ______ (meet) at the conference last year.",
    "verb": "meet",
    "answer": "met",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last"
    ],
    "vi": "Chúng tôi đã gặp nhau tại hội nghị vào năm ngoái."
  },
  {
    "id": 557,
    "sentence": "They ______ (live) in this city for twenty years by 2030.",
    "verb": "live",
    "answer": "will have been living",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by",
      "for"
    ],
    "vi": "Đến năm 2030, họ sẽ sống ở thành phố này được hai mươi năm."
  },
  {
    "id": 558,
    "sentence": "She ______ (make) all the arrangements before we arrived.",
    "verb": "make",
    "answer": "had made",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Cô ấy đã thực hiện mọi sự sắp xếp trước khi chúng tôi đến."
  },
  {
    "id": 559,
    "sentence": "He ______ (forget) her birthday so he apologised.",
    "verb": "forget",
    "answer": "had forgotten",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [],
    "vi": "Anh ấy đã quên sinh nhật cô ấy nên anh ấy đã xin lỗi."
  },
  {
    "id": 560,
    "sentence": "We ______ (wait) patiently for years by the time the opportunity comes.",
    "verb": "wait",
    "answer": "will have been waiting",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "for years",
      "by",
      "for",
      "by the time"
    ],
    "vi": "Đến khi cơ hội xuất hiện, chúng tôi đã kiên nhẫn chờ đợi suốt nhiều năm rồi."
  },
  {
    "id": 561,
    "sentence": "We ______ (celebrate) his birthday when the power went out.",
    "verb": "celebrate",
    "answer": "were celebrating",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Chúng tôi đang tổ chức sinh nhật cho anh ấy thì mất điện."
  },
  {
    "id": 562,
    "sentence": "She ______ (feel) better for weeks by the time she returns to work.",
    "verb": "feel",
    "answer": "will have been feeling",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by",
      "for",
      "by the time"
    ],
    "vi": "Đến thời điểm quay trở lại làm việc, cô ấy đã cảm thấy khỏe hơn được vài tuần rồi."
  },
  {
    "id": 563,
    "sentence": "We ______ (laugh) about this situation later.",
    "verb": "laugh",
    "answer": "will be laughing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "We will be laughing (laugh) about this situation later."
  },
  {
    "id": 564,
    "sentence": "He ______ (drive) for eight hours by the time he reaches the city.",
    "verb": "drive",
    "answer": "will have been driving",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by",
      "for",
      "by the time"
    ],
    "vi": "Anh ấy sẽ lái xe được tám tiếng đồng hồ vào thời điểm anh ấy đến thành phố."
  },
  {
    "id": 565,
    "sentence": "By the time you arrive at the station, the last train ______ (leave).",
    "verb": "leave",
    "answer": "will have left",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the time"
    ],
    "vi": "Đến khi bạn tới ga, chuyến tàu cuối cùng sẽ đã rời đi rồi."
  },
  {
    "id": 566,
    "sentence": "I ______ (find) a wallet on the street.",
    "verb": "find",
    "answer": "found",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Tôi đã tìm thấy một chiếc ví trên đường."
  },
  {
    "id": 567,
    "sentence": "We ______ (catch) the earlier train so we arrived early.",
    "verb": "catch",
    "answer": "had caught",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [],
    "vi": "Chúng tôi đã bắt chuyến tàu sớm hơn nên chúng tôi đến nơi sớm."
  },
  {
    "id": 568,
    "sentence": "They ______ (walk) in the park when they saw the accident.",
    "verb": "walk",
    "answer": "were walking",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "They were walking (walk) in the park when they saw the accident."
  },
  {
    "id": 569,
    "sentence": "The dog ______ (chase) a cat in the garden.",
    "verb": "chase",
    "answer": "is chasing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Con chó đang đuổi theo một con mèo trong vườn."
  },
  {
    "id": 570,
    "sentence": "They ______ (train) hard for the Olympics for four years.",
    "verb": "train",
    "answer": "will have been training",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "for"
    ],
    "vi": "Họ sẽ đã và đang tập luyện chăm chỉ cho Thế vận hội trong suốt bốn năm."
  },
  {
    "id": 571,
    "sentence": "We ______ (save) enough money to buy a house by next year.",
    "verb": "save",
    "answer": "will have saved",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by",
      "next"
    ],
    "vi": "Đến năm tới, chúng tôi sẽ tiết kiệm đủ tiền để mua một ngôi nhà."
  },
  {
    "id": 572,
    "sentence": "He ______ (graduate) next year.",
    "verb": "graduate",
    "answer": "will graduate",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next"
    ],
    "vi": "Anh ấy sẽ tốt nghiệp vào năm tới."
  },
  {
    "id": 573,
    "sentence": "They ______ (arrive) by the time the meeting starts.",
    "verb": "arrive",
    "answer": "will have arrived",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by",
      "by the time"
    ],
    "vi": "They will have arrived (arrive) by the time the meeting starts."
  },
  {
    "id": 574,
    "sentence": "She ______ (tell) him the news by the time we meet.",
    "verb": "tell",
    "answer": "will have told",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by",
      "by the time"
    ],
    "vi": "Cô ấy sẽ kể cho anh ấy nghe tin đó vào thời điểm chúng ta gặp nhau."
  },
  {
    "id": 575,
    "sentence": "He ______ (write) emails every day.",
    "verb": "write",
    "answer": "writes",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "every"
    ],
    "vi": "Anh ấy viết email mỗi ngày."
  },
  {
    "id": 576,
    "sentence": "He ______ (study) medicine for six years.",
    "verb": "study",
    "answer": "has been studying",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Anh ấy đã học y được sáu năm rồi."
  },
  {
    "id": 577,
    "sentence": "He ______ (tell) you the truth.",
    "verb": "tell",
    "answer": "will tell",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "He will tell (tell) you the truth."
  },
  {
    "id": 578,
    "sentence": "We ______ (wait) for the teacher for nearly an hour.",
    "verb": "wait",
    "answer": "have been waiting",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Chúng tôi đã đợi giáo viên được gần một tiếng đồng hồ rồi."
  },
  {
    "id": 579,
    "sentence": "The phone ______ (ring). Can you answer it?",
    "verb": "ring",
    "answer": "is ringing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "The phone is ringing (ring). Can you answer it?"
  },
  {
    "id": 580,
    "sentence": "She ______ (start) her new job next Monday.",
    "verb": "start",
    "answer": "will start",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next"
    ],
    "vi": "Cô ấy sẽ bắt đầu công việc mới của mình vào thứ Hai tuần tới."
  },
  {
    "id": 581,
    "sentence": "They ______ (have) dinner at 8 p.m.",
    "verb": "have",
    "answer": "will be having",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "Họ sẽ dùng bữa tối vào lúc 8 giờ tối."
  },
  {
    "id": 582,
    "sentence": "The shop ______ (close) at 9 p.m.",
    "verb": "close",
    "answer": "closes",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Cửa hàng đóng cửa lúc 9 giờ tối."
  },
  {
    "id": 583,
    "sentence": "They ______ (choose) the wrong option.",
    "verb": "choose",
    "answer": "have chosen",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Họ đã chọn sai phương án."
  },
  {
    "id": 584,
    "sentence": "I ______ (be) to more than twenty countries by the age of thirty.",
    "verb": "be",
    "answer": "will have been",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by"
    ],
    "vi": "Đến năm ba mươi tuổi, tôi sẽ đã đặt chân đến hơn hai mươi quốc gia."
  },
  {
    "id": 585,
    "sentence": "I ______ (never / try) sushi before that night.",
    "verb": "never / try",
    "answer": "had never tried",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "never",
      "before"
    ],
    "vi": "Tôi chưa từng thử món sushi trước đêm đó."
  },
  {
    "id": 586,
    "sentence": "We ______ (plan) a trip to Da Nang this summer.",
    "verb": "plan",
    "answer": "are planning",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Chúng tôi đang lên kế hoạch cho một chuyến đi đến Đà Nẵng vào mùa hè này."
  },
  {
    "id": 587,
    "sentence": "He ______ (not listen) to me.",
    "verb": "not listen",
    "answer": "is not listening / isn't listening",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Anh ấy không lắng nghe tôi."
  },
  {
    "id": 588,
    "sentence": "He ______ (look) for his keys for half an hour when he found them.",
    "verb": "look",
    "answer": "had been looking",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "when"
    ],
    "vi": "Anh ấy đã tìm chìa khóa của mình suốt nửa tiếng đồng hồ thì tìm thấy chúng."
  },
  {
    "id": 589,
    "sentence": "I ______ (read) an interesting novel these days.",
    "verb": "read",
    "answer": "am reading",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Dạo này tôi đang đọc một cuốn tiểu thuyết thú vị."
  },
  {
    "id": 590,
    "sentence": "They ______ (save) money for a long time before buying the house.",
    "verb": "save",
    "answer": "had been saving",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Họ đã tiết kiệm tiền trong một thời gian dài trước khi mua ngôi nhà đó."
  },
  {
    "id": 591,
    "sentence": "She ______ (not go) abroad this year.",
    "verb": "not go",
    "answer": "will not go / won't go",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Cô ấy sẽ không ra nước ngoài trong năm nay."
  },
  {
    "id": 592,
    "sentence": "He ______ never ______ (see) that film.",
    "verb": "see",
    "answer": "has, seen",
    "blanks": 2,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "never"
    ],
    "vi": "Anh ấy chưa bao giờ xem bộ phim đó."
  },
  {
    "id": 593,
    "sentence": "They ______ (study) in the library all afternoon.",
    "verb": "study",
    "answer": "were studying",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "all afternoon",
      "after"
    ],
    "vi": "They were studying (study) in the library all afternoon."
  },
  {
    "id": 594,
    "sentence": "She ______ (not accept) that offer.",
    "verb": "not accept",
    "answer": "will not accept / won't accept",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Cô ấy sẽ không chấp nhận lời đề nghị đó."
  },
  {
    "id": 595,
    "sentence": "I ______ (wait) for this opportunity for years before it came.",
    "verb": "wait",
    "answer": "had been waiting",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "I had been waiting (wait) for this opportunity for years before it came."
  },
  {
    "id": 596,
    "sentence": "Be quiet! The teacher ______ (speak).",
    "verb": "speak",
    "answer": "is speaking",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Be quiet! The teacher is speaking (speak)."
  },
  {
    "id": 597,
    "sentence": "She ______ (work) on this project for months.",
    "verb": "work",
    "answer": "has been working",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for months"
    ],
    "vi": "Cô ấy đã làm việc với dự án này được nhiều tháng rồi."
  },
  {
    "id": 598,
    "sentence": "We ______ (prepare) for the presentation yesterday afternoon.",
    "verb": "prepare",
    "answer": "were preparing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "yesterday",
      "after"
    ],
    "vi": "We were preparing (prepare) for the presentation yesterday afternoon."
  },
  {
    "id": 599,
    "sentence": "They ______ (renovate) the old building for nearly a year.",
    "verb": "renovate",
    "answer": "had been renovating",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for"
    ],
    "vi": "Họ đã cải tạo tòa nhà cũ đó được gần một năm rồi."
  },
  {
    "id": 600,
    "sentence": "She ______ (break) her arm while skiing.",
    "verb": "break",
    "answer": "broke",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "while"
    ],
    "vi": "Cô ấy bị gãy tay khi đang trượt tuyết."
  },
  {
    "id": 601,
    "sentence": "She always ______ (wake) up early on weekdays.",
    "verb": "wake",
    "answer": "wakes",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "always"
    ],
    "vi": "Cô ấy luôn thức dậy sớm vào các ngày trong tuần."
  },
  {
    "id": 602,
    "sentence": "The train ______ (leave) at 7 a.m. every morning.",
    "verb": "leave",
    "answer": "leaves",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "every"
    ],
    "vi": "Chuyến tàu rời ga lúc 7 giờ sáng mỗi ngày."
  },
  {
    "id": 603,
    "sentence": "Water ______ (freeze) at 0 degrees Celsius.",
    "verb": "freeze",
    "answer": "freezes",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Nước đóng băng ở 0 độ C."
  },
  {
    "id": 604,
    "sentence": "My father ______ (read) the newspaper every morning.",
    "verb": "read",
    "answer": "reads",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "every"
    ],
    "vi": "Bố tôi đọc báo mỗi sáng."
  },
  {
    "id": 605,
    "sentence": "They ______ (not eat) meat on Fridays.",
    "verb": "not eat",
    "answer": "do not eat / don't eat",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Họ không ăn thịt vào các ngày thứ Sáu."
  },
  {
    "id": 606,
    "sentence": "He ______ (prefer) coffee to tea.",
    "verb": "prefer",
    "answer": "prefers",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Anh ấy thích cà phê hơn trà."
  },
  {
    "id": 607,
    "sentence": "Birds ______ (migrate) south in winter.",
    "verb": "migrate",
    "answer": "migrate",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Chim di cư về phương nam vào mùa đông."
  },
  {
    "id": 608,
    "sentence": "The shop ______ (open) at 9 a.m. daily.",
    "verb": "open",
    "answer": "opens",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Cửa hàng mở cửa lúc 9 giờ sáng hàng ngày."
  },
  {
    "id": 609,
    "sentence": "She ______ (teach) English at a primary school.",
    "verb": "teach",
    "answer": "teaches",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Cô ấy dạy tiếng Anh ở một trường tiểu học."
  },
  {
    "id": 610,
    "sentence": "We ______ (usually / go) to the park on Sundays.",
    "verb": "usually go",
    "answer": "usually go",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "usually"
    ],
    "vi": "Chúng tôi thường đi công viên vào Chủ nhật."
  },
  {
    "id": 611,
    "sentence": "The committee ______ (convene) every first Monday of the month.",
    "verb": "convene",
    "answer": "convenes",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "every"
    ],
    "vi": "Ủy ban họp vào thứ Hai đầu tiên mỗi tháng."
  },
  {
    "id": 612,
    "sentence": "She ______ (not tolerate) any form of discrimination in the workplace.",
    "verb": "not tolerate",
    "answer": "does not tolerate / doesn't tolerate",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Cô ấy không dung thứ bất kỳ hình thức phân biệt đối xử nào tại nơi làm việc."
  },
  {
    "id": 613,
    "sentence": "Water ______ (boil) at 100 degrees Celsius at sea level.",
    "verb": "boil",
    "answer": "boils",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Nước sôi ở 100 độ C ở mực nước biển."
  },
  {
    "id": 614,
    "sentence": "My colleague always ______ (submit) reports ahead of the deadline.",
    "verb": "submit",
    "answer": "submits",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "always"
    ],
    "vi": "Đồng nghiệp của tôi luôn nộp báo cáo trước hạn."
  },
  {
    "id": 615,
    "sentence": "The museum ______ (open) its doors to the public at 9 a.m. daily.",
    "verb": "open",
    "answer": "opens",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Bảo tàng mở cửa đón công chúng lúc 9 giờ sáng hàng ngày."
  },
  {
    "id": 616,
    "sentence": "He rarely ______ (express) his true opinions in meetings.",
    "verb": "express",
    "answer": "expresses",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "rarely"
    ],
    "vi": "Anh ấy hiếm khi bày tỏ ý kiến thật của mình trong các cuộc họp."
  },
  {
    "id": 617,
    "sentence": "Most people ______ (underestimate) the impact of climate change.",
    "verb": "underestimate",
    "answer": "underestimate",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Hầu hết mọi người đều đánh giá thấp tác động của biến đổi khí hậu."
  },
  {
    "id": 618,
    "sentence": "The train ______ (depart) from platform 3 every hour.",
    "verb": "depart",
    "answer": "departs",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "every"
    ],
    "vi": "Tàu khởi hành từ sân ga số 3 mỗi giờ."
  },
  {
    "id": 619,
    "sentence": "She ______ (not believe) in superstitions of any kind.",
    "verb": "not believe",
    "answer": "does not believe / doesn't believe",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Cô ấy không tin vào mê tín dị đoan dưới bất kỳ hình thức nào."
  },
  {
    "id": 620,
    "sentence": "Globalisation ______ (affect) nearly every aspect of modern life.",
    "verb": "affect",
    "answer": "affects",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Toàn cầu hóa ảnh hưởng đến hầu hết mọi khía cạnh của cuộc sống hiện đại."
  },
  {
    "id": 621,
    "sentence": "The board of directors ______ (meet) quarterly to review performance.",
    "verb": "meet",
    "answer": "meets",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Hội đồng quản trị họp hàng quý để đánh giá hiệu suất."
  },
  {
    "id": 622,
    "sentence": "Children ______ (absorb) languages more easily than adults.",
    "verb": "absorb",
    "answer": "absorb",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Trẻ em tiếp thu ngôn ngữ dễ dàng hơn người lớn."
  },
  {
    "id": 623,
    "sentence": "This species of bird ______ (migrate) south every autumn.",
    "verb": "migrate",
    "answer": "migrates",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "every"
    ],
    "vi": "Loài chim này di cư về phương Nam vào mỗi mùa thu."
  },
  {
    "id": 624,
    "sentence": "He ______ (not approve) of working overtime without compensation.",
    "verb": "not approve",
    "answer": "does not approve / doesn't approve",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Anh ấy không tán thành việc làm thêm giờ mà không được bồi thường."
  },
  {
    "id": 625,
    "sentence": "The constitution ______ (guarantee) fundamental rights to all citizens.",
    "verb": "guarantee",
    "answer": "guarantees",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Hiến pháp đảm bảo các quyền cơ bản cho mọi công dân."
  },
  {
    "id": 626,
    "sentence": "She usually ______ (prioritise) long-term benefits over short-term gains.",
    "verb": "prioritise",
    "answer": "prioritises",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "usually"
    ],
    "vi": "Cô ấy thường ưu tiên lợi ích dài hạn hơn lợi ích ngắn hạn."
  },
  {
    "id": 627,
    "sentence": "The river ______ (flow) through three different provinces.",
    "verb": "flow",
    "answer": "flows",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Con sông chảy qua ba tỉnh khác nhau."
  },
  {
    "id": 628,
    "sentence": "Experts ______ (recommend) regular exercise for better mental health.",
    "verb": "recommend",
    "answer": "recommend",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Các chuyên gia khuyến nghị tập thể dục đều đặn để cải thiện sức khỏe tinh thần."
  },
  {
    "id": 629,
    "sentence": "My father never ______ (complain) about his workload.",
    "verb": "complain",
    "answer": "complains",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "never"
    ],
    "vi": "Bố tôi không bao giờ phàn nàn về khối lượng công việc của mình."
  },
  {
    "id": 630,
    "sentence": "The sun ______ (rise) in the east and sets in the west.",
    "verb": "rise",
    "answer": "rises",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Mặt trời mọc ở phía Đông và lặn ở phía Tây."
  },
  {
    "id": 631,
    "sentence": "She ______ (speak) three foreign languages fluently.",
    "verb": "speak",
    "answer": "speaks",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Cô ấy nói thành thạo ba ngoại ngữ."
  },
  {
    "id": 632,
    "sentence": "The company ______ (specialise) in sustainable packaging solutions.",
    "verb": "specialise",
    "answer": "specialises",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Công ty chuyên về các giải pháp bao bì bền vững."
  },
  {
    "id": 633,
    "sentence": "People ______ (tend) to make better decisions after a good night's sleep.",
    "verb": "tend",
    "answer": "tend",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Mọi người có xu hướng đưa ra quyết định tốt hơn sau một đêm ngủ ngon."
  },
  {
    "id": 634,
    "sentence": "This traditional festival ______ (take) place every spring.",
    "verb": "take",
    "answer": "takes",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "every"
    ],
    "vi": "Lễ hội truyền thống này diễn ra vào mỗi mùa xuân."
  },
  {
    "id": 635,
    "sentence": "He ______ (not favour) drastic changes without thorough consultation.",
    "verb": "not favour",
    "answer": "does not favour / doesn't favour",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Anh ấy không ủng hộ những thay đổi quyết liệt nếu chưa có sự tham vấn kỹ lưỡng."
  },
  {
    "id": 636,
    "sentence": "The average temperature ______ (increase) slightly each decade.",
    "verb": "increase",
    "answer": "increases",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Nhiệt độ trung bình tăng nhẹ mỗi thập kỷ."
  },
  {
    "id": 637,
    "sentence": "She always ______ (double-check) the figures before submitting them.",
    "verb": "double-check",
    "answer": "double-checks",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "always"
    ],
    "vi": "Cô ấy luôn kiểm tra lại số liệu trước khi nộp."
  },
  {
    "id": 638,
    "sentence": "Most universities ______ (require) a minimum IELTS score for admission.",
    "verb": "require",
    "answer": "require",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Hầu hết các trường đại học yêu cầu điểm IELTS tối thiểu để nhập học."
  },
  {
    "id": 639,
    "sentence": "The law ______ (prohibit) the sale of alcohol to minors.",
    "verb": "prohibit",
    "answer": "prohibits",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Luật pháp cấm bán rượu cho trẻ vị thành niên."
  },
  {
    "id": 640,
    "sentence": "He ______ (prefer) reading non-fiction to novels.",
    "verb": "prefer",
    "answer": "prefers",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Anh ấy thích đọc sách phi hư cấu hơn tiểu thuyết."
  },
  {
    "id": 641,
    "sentence": "The human brain ______ (consume) about 20% of the body's energy.",
    "verb": "consume",
    "answer": "consumes",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Não người tiêu thụ khoảng 20% năng lượng của cơ thể."
  },
  {
    "id": 642,
    "sentence": "She ______ (not reveal) confidential information to outsiders.",
    "verb": "not reveal",
    "answer": "does not reveal / doesn't reveal",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Cô ấy không tiết lộ thông tin mật cho người ngoài."
  },
  {
    "id": 643,
    "sentence": "The conference ______ (attract) participants from over 40 countries.",
    "verb": "attract",
    "answer": "attracts",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Hội nghị thu hút người tham dự từ hơn 40 quốc gia."
  },
  {
    "id": 644,
    "sentence": "My grandmother still ______ (knit) scarves for the whole family.",
    "verb": "knit",
    "answer": "knits",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Bà tôi vẫn đan khăn cho cả gia đình."
  },
  {
    "id": 645,
    "sentence": "The government ______ (impose) strict regulations on industrial waste.",
    "verb": "impose",
    "answer": "imposes",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Chính phủ áp đặt các quy định nghiêm ngặt về chất thải công nghiệp."
  },
  {
    "id": 646,
    "sentence": "He rarely ______ (miss) an opportunity to improve his skills.",
    "verb": "miss",
    "answer": "misses",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "rarely"
    ],
    "vi": "Anh ấy hiếm khi bỏ lỡ cơ hội để nâng cao kỹ năng của mình."
  },
  {
    "id": 647,
    "sentence": "This app ______ (help) users track their daily carbon footprint.",
    "verb": "help",
    "answer": "helps",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Ứng dụng này giúp người dùng theo dõi lượng khí thải carbon hàng ngày của họ."
  },
  {
    "id": 648,
    "sentence": "She ______ (commute) to work by bicycle every day.",
    "verb": "commute",
    "answer": "commutes",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [
      "every"
    ],
    "vi": "Cô ấy đi làm bằng xe đạp mỗi ngày."
  },
  {
    "id": 649,
    "sentence": "The data ______ (indicate) a significant improvement in air quality.",
    "verb": "indicate",
    "answer": "indicates",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Dữ liệu cho thấy sự cải thiện đáng kể về chất lượng không khí."
  },
  {
    "id": 650,
    "sentence": "He ______ (not trust) online reviews without verifying the sources.",
    "verb": "not trust",
    "answer": "does not trust / doesn't trust",
    "blanks": 1,
    "tense": "Present Simple",
    "explanation": "Sự thật, thói quen, lịch trình cố định hoặc trạng thái. Dấu hiệu: always, usually, often, every day/week, on Sundays, in the morning, scientific facts...",
    "signals": [],
    "vi": "Anh ấy không tin các đánh giá trực tuyến nếu chưa xác minh nguồn."
  },
  {
    "id": 651,
    "sentence": "Look! The children ______ (play) in the garden right now.",
    "verb": "play",
    "answer": "are playing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "Look!",
      "right now"
    ],
    "vi": "Nhìn kìa! Bọn trẻ đang chơi trong vườn ngay lúc này."
  },
  {
    "id": 652,
    "sentence": "She ______ (study) for her final exams this week.",
    "verb": "study",
    "answer": "is studying",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "this week"
    ],
    "vi": "Cô ấy đang ôn thi cuối kỳ tuần này."
  },
  {
    "id": 653,
    "sentence": "They ______ (build) a new house at the moment.",
    "verb": "build",
    "answer": "are building",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "at the moment"
    ],
    "vi": "Họ đang xây một ngôi nhà mới lúc này."
  },
  {
    "id": 654,
    "sentence": "I ______ (not work) today because I am on holiday.",
    "verb": "not work",
    "answer": "am not working",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Hôm nay tôi không làm việc vì đang nghỉ phép."
  },
  {
    "id": 655,
    "sentence": "She ______ (currently / negotiate) a major contract with an overseas partner.",
    "verb": "currently / negotiate",
    "answer": "is currently negotiating",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "currently"
    ],
    "vi": "Cô ấy hiện đang đàm phán một hợp đồng lớn với đối tác nước ngoài."
  },
  {
    "id": 656,
    "sentence": "We ______ (have) dinner at a restaurant tonight.",
    "verb": "have",
    "answer": "are having",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "tonight"
    ],
    "vi": "Tối nay chúng tôi đang dùng bữa tại một nhà hàng."
  },
  {
    "id": 657,
    "sentence": "He ______ (wait) for the bus at the station now.",
    "verb": "wait",
    "answer": "is waiting",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "now"
    ],
    "vi": "Anh ấy đang đợi xe buýt ở nhà ga lúc này."
  },
  {
    "id": 658,
    "sentence": "The baby ______ (sleep) peacefully at the moment.",
    "verb": "sleep",
    "answer": "is sleeping",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "at the moment"
    ],
    "vi": "Em bé đang ngủ ngon lành lúc này."
  },
  {
    "id": 659,
    "sentence": "Why ______ you ______ (wear) formal attire today?",
    "verb": "wear",
    "answer": "are, wearing",
    "blanks": 2,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Sao hôm nay bạn lại mặc trang phục trang trọng thế?"
  },
  {
    "id": 660,
    "sentence": "I ______ (write) an email to my boss currently.",
    "verb": "write",
    "answer": "am writing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "currently"
    ],
    "vi": "Tôi đang viết email cho sếp của mình."
  },
  {
    "id": 661,
    "sentence": "The company ______ (expand) its operations into Southeast Asia this year.",
    "verb": "expand",
    "answer": "is expanding",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "this year"
    ],
    "vi": "Công ty đang mở rộng hoạt động sang Đông Nam Á trong năm nay."
  },
  {
    "id": 662,
    "sentence": "I ______ (not attend) the seminar this afternoon; I have another commitment.",
    "verb": "not attend",
    "answer": "am not attending",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "this afternoon"
    ],
    "vi": "Tôi không tham dự hội thảo chiều nay; tôi có việc khác."
  },
  {
    "id": 663,
    "sentence": "They ______ (renovate) the historic building to preserve its original features.",
    "verb": "renovate",
    "answer": "are renovating",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Họ đang cải tạo tòa nhà lịch sử để bảo tồn các đặc điểm nguyên bản."
  },
  {
    "id": 664,
    "sentence": "At the moment, the research team ______ (analyse) the latest survey results.",
    "verb": "analyse",
    "answer": "is analysing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "At the moment"
    ],
    "vi": "Hiện tại, nhóm nghiên cứu đang phân tích kết quả khảo sát mới nhất."
  },
  {
    "id": 665,
    "sentence": "She ______ (prepare) a comprehensive presentation for the board meeting.",
    "verb": "prepare",
    "answer": "is preparing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Cô ấy đang chuẩn bị bài thuyết trình toàn diện cho cuộc họp hội đồng."
  },
  {
    "id": 666,
    "sentence": "The temperature ______ (rise) rapidly due to the heatwave.",
    "verb": "rise",
    "answer": "is rising",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Nhiệt độ đang tăng nhanh do đợt nắng nóng."
  },
  {
    "id": 667,
    "sentence": "We ______ (not use) the old software system any longer.",
    "verb": "not use",
    "answer": "are not using / aren't using",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Chúng tôi không còn sử dụng hệ thống phần mềm cũ nữa."
  },
  {
    "id": 668,
    "sentence": "Listen! Someone ______ (knock) on the front door.",
    "verb": "knock",
    "answer": "is knocking",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "Listen!"
    ],
    "vi": "Nghe này! Có ai đó đang gõ cửa trước."
  },
  {
    "id": 669,
    "sentence": "The government ______ (implement) a series of economic reforms this quarter.",
    "verb": "implement",
    "answer": "is implementing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "this quarter"
    ],
    "vi": "Chính phủ đang thực hiện một loạt cải cách kinh tế trong quý này."
  },
  {
    "id": 670,
    "sentence": "He ______ (struggle) to adapt to the new working environment.",
    "verb": "struggle",
    "answer": "is struggling",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Anh ấy đang gặp khó khăn trong việc thích nghi với môi trường làm việc mới."
  },
  {
    "id": 671,
    "sentence": "They ______ (discuss) the feasibility of the proposed project right now.",
    "verb": "discuss",
    "answer": "are discussing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "right now"
    ],
    "vi": "Họ đang thảo luận về tính khả thi của dự án được đề xuất ngay lúc này."
  },
  {
    "id": 672,
    "sentence": "I ______ (consider) applying for a scholarship abroad.",
    "verb": "consider",
    "answer": "am considering",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Tôi đang cân nhắc nộp đơn xin học bổng ở nước ngoài."
  },
  {
    "id": 673,
    "sentence": "The activists ______ (campaign) for stronger environmental protection laws.",
    "verb": "campaign",
    "answer": "are campaigning",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Các nhà hoạt động đang vận động cho luật bảo vệ môi trường mạnh mẽ hơn."
  },
  {
    "id": 674,
    "sentence": "Why ______ the baby ______ (cry) so loudly?",
    "verb": "cry",
    "answer": "is, crying",
    "blanks": 2,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Sao em bé lại khóc to thế?"
  },
  {
    "id": 675,
    "sentence": "She ______ (temporarily / stay) with her relatives while her flat is being renovated.",
    "verb": "temporarily / stay",
    "answer": "is temporarily staying",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Cô ấy tạm thời ở với người thân trong lúc căn hộ đang được sửa chữa."
  },
  {
    "id": 676,
    "sentence": "The media ______ (cover) the international summit extensively this week.",
    "verb": "cover",
    "answer": "is covering",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "this week"
    ],
    "vi": "Truyền thông đang đưa tin rộng rãi về hội nghị thượng đỉnh quốc tế trong tuần này."
  },
  {
    "id": 677,
    "sentence": "We ______ (witness) a significant shift in consumer behaviour.",
    "verb": "witness",
    "answer": "are witnessing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Chúng ta đang chứng kiến sự thay đổi đáng kể trong hành vi của người tiêu dùng."
  },
  {
    "id": 678,
    "sentence": "He ______ (not participate) in the debate this evening.",
    "verb": "not participate",
    "answer": "is not participating / isn't participating",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "this evening"
    ],
    "vi": "Anh ấy không tham gia cuộc tranh luận tối nay."
  },
  {
    "id": 679,
    "sentence": "The students ______ (conduct) a field study on urban biodiversity.",
    "verb": "conduct",
    "answer": "are conducting",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Sinh viên đang tiến hành nghiên cứu thực địa về đa dạng sinh học đô thị."
  },
  {
    "id": 680,
    "sentence": "Currently, more and more people ______ (opt) for remote work arrangements.",
    "verb": "opt",
    "answer": "are opting",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "Currently"
    ],
    "vi": "Hiện nay, ngày càng nhiều người chọn hình thức làm việc từ xa."
  },
  {
    "id": 681,
    "sentence": "She ______ (revise) the manuscript for the third time.",
    "verb": "revise",
    "answer": "is revising",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Cô ấy đang sửa bản thảo lần thứ ba."
  },
  {
    "id": 682,
    "sentence": "The river levels ______ (rise) after the heavy rainfall overnight.",
    "verb": "rise",
    "answer": "are rising",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Mực nước sông đang dâng cao sau trận mưa lớn suốt đêm."
  },
  {
    "id": 683,
    "sentence": "I ______ (try) to cut down on my screen time these days.",
    "verb": "try",
    "answer": "am trying",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "these days"
    ],
    "vi": "Những ngày này tôi đang cố gắng giảm thời gian nhìn màn hình."
  },
  {
    "id": 684,
    "sentence": "They ______ (launch) a new awareness campaign about mental health.",
    "verb": "launch",
    "answer": "are launching",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Họ đang khởi động một chiến dịch nâng cao nhận thức về sức khỏe tinh thần."
  },
  {
    "id": 685,
    "sentence": "Why ______ he ______ (wear) a suit on such a casual occasion?",
    "verb": "wear",
    "answer": "is, wearing",
    "blanks": 2,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Sao anh ấy lại mặc vest trong một dịp bình thường như vậy?"
  },
  {
    "id": 686,
    "sentence": "The organisation ______ (recruit) volunteers for the upcoming charity event.",
    "verb": "recruit",
    "answer": "is recruiting",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Tổ chức đang tuyển tình nguyện viên cho sự kiện từ thiện sắp tới."
  },
  {
    "id": 687,
    "sentence": "She ______ (not feel) confident about the interview tomorrow.",
    "verb": "not feel",
    "answer": "is not feeling / isn't feeling",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Cô ấy không cảm thấy tự tin về buổi phỏng vấn ngày mai."
  },
  {
    "id": 688,
    "sentence": "At present, scientists ______ (explore) alternative energy sources.",
    "verb": "explore",
    "answer": "are exploring",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "At present"
    ],
    "vi": "Hiện tại, các nhà khoa học đang khám phá các nguồn năng lượng thay thế."
  },
  {
    "id": 689,
    "sentence": "We ______ (experience) some technical difficulties with the live stream.",
    "verb": "experience",
    "answer": "are experiencing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Chúng tôi đang gặp một số sự cố kỹ thuật với buổi phát trực tiếp."
  },
  {
    "id": 690,
    "sentence": "The committee ______ (evaluate) all the submitted proposals this month.",
    "verb": "evaluate",
    "answer": "is evaluating",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "this month"
    ],
    "vi": "Ủy ban đang đánh giá tất cả các đề xuất đã nộp trong tháng này."
  },
  {
    "id": 691,
    "sentence": "He ______ (gradually / recover) from the surgery.",
    "verb": "gradually / recover",
    "answer": "is gradually recovering",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Anh ấy đang dần hồi phục sau ca phẫu thuật."
  },
  {
    "id": 692,
    "sentence": "They ______ (not accept) new applications until next semester.",
    "verb": "not accept",
    "answer": "are not accepting / aren't accepting",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Họ không nhận hồ sơ mới cho đến học kỳ tới."
  },
  {
    "id": 693,
    "sentence": "Look at those clouds! It ______ (get) darker and darker.",
    "verb": "get",
    "answer": "is getting",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "Look"
    ],
    "vi": "Nhìn những đám mây kìa! Trời đang tối dần."
  },
  {
    "id": 694,
    "sentence": "The startup ______ (attract) a lot of attention from investors lately.",
    "verb": "attract",
    "answer": "is attracting",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "lately"
    ],
    "vi": "Startup đang thu hút nhiều sự chú ý từ các nhà đầu tư gần đây."
  },
  {
    "id": 695,
    "sentence": "I ______ (work) on a confidential project, so I cannot discuss the details.",
    "verb": "work",
    "answer": "am working",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Tôi đang làm một dự án mật, nên không thể bàn về chi tiết."
  },
  {
    "id": 696,
    "sentence": "She ______ (constantly / improve) her public speaking skills.",
    "verb": "constantly / improve",
    "answer": "is constantly improving",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "constantly"
    ],
    "vi": "Cô ấy không ngừng cải thiện kỹ năng nói trước công chúng."
  },
  {
    "id": 697,
    "sentence": "The local authorities ______ (monitor) the situation closely.",
    "verb": "monitor",
    "answer": "are monitoring",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [],
    "vi": "Chính quyền địa phương đang theo dõi tình hình một cách chặt chẽ."
  },
  {
    "id": 698,
    "sentence": "The baby ______ (sleep) peacefully at the moment.",
    "verb": "sleep",
    "answer": "is sleeping",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "at the moment"
    ],
    "vi": "Em bé đang ngủ ngon lành lúc này."
  },
  {
    "id": 699,
    "sentence": "They ______ (discuss) an important issue right now.",
    "verb": "discuss",
    "answer": "are discussing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "right now"
    ],
    "vi": "Họ đang thảo luận một vấn đề quan trọng ngay lúc này."
  },
  {
    "id": 700,
    "sentence": "I ______ (write) an email to my boss currently.",
    "verb": "write",
    "answer": "am writing",
    "blanks": 1,
    "tense": "Present Continuous",
    "explanation": "Hành động đang diễn ra tại thời điểm nói, kế hoạch gần hoặc xu hướng tạm thời. Dấu hiệu: now, at the moment, Look!, Listen!, currently, this week, today...",
    "signals": [
      "currently"
    ],
    "vi": "Tôi đang viết email cho sếp của mình."
  },
  {
    "id": 701,
    "sentence": "She ______ (already / finish) her homework.",
    "verb": "already finish",
    "answer": "has already finished",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "already"
    ],
    "vi": "Cô ấy đã hoàn thành bài tập về nhà rồi."
  },
  {
    "id": 702,
    "sentence": "I ______ (never / be) to Japan before.",
    "verb": "never be",
    "answer": "have never been",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "never",
      "before"
    ],
    "vi": "Tôi chưa từng đến Nhật Bản trước đây."
  },
  {
    "id": 703,
    "sentence": "She ______ (already / submit) her thesis to the examination board.",
    "verb": "already / submit",
    "answer": "has already submitted",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "already"
    ],
    "vi": "Cô ấy đã nộp luận văn cho hội đồng giám khảo rồi."
  },
  {
    "id": 704,
    "sentence": "He ______ (just / arrive) home.",
    "verb": "just arrive",
    "answer": "has just arrived",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "just"
    ],
    "vi": "Anh ấy vừa mới về đến nhà."
  },
  {
    "id": 705,
    "sentence": "We ______ (not see) that movie yet.",
    "verb": "not see",
    "answer": "have not seen / haven't seen",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "yet"
    ],
    "vi": "Chúng tôi chưa xem bộ phim đó."
  },
  {
    "id": 706,
    "sentence": "She ______ (write) three emails this morning.",
    "verb": "write",
    "answer": "has written",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "this morning"
    ],
    "vi": "Cô ấy đã viết ba email sáng nay."
  },
  {
    "id": 707,
    "sentence": "I ______ (lose) my keys. I can't find them anywhere.",
    "verb": "lose",
    "answer": "have lost",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Tôi đã làm mất chìa khóa. Tôi không thể tìm thấy chúng ở đâu cả."
  },
  {
    "id": 708,
    "sentence": "I ______ (never / encounter) such a complex ethical dilemma before.",
    "verb": "never / encounter",
    "answer": "have never encountered",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "never",
      "before"
    ],
    "vi": "Tôi chưa bao giờ gặp phải tình huống đạo đức phức tạp như vậy."
  },
  {
    "id": 709,
    "sentence": "He ______ (break) his arm so he can't play football.",
    "verb": "break",
    "answer": "has broken",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Anh ấy đã bị gãy tay nên không thể chơi bóng đá."
  },
  {
    "id": 710,
    "sentence": "We ______ (know) each other for ten years.",
    "verb": "know",
    "answer": "have known",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "for"
    ],
    "vi": "Chúng tôi đã biết nhau được mười năm."
  },
  {
    "id": 711,
    "sentence": "They ______ (raise) over two million dollars for the relief fund so far.",
    "verb": "raise",
    "answer": "have raised",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "so far"
    ],
    "vi": "Họ đã gây quỹ được hơn hai triệu đô la cho quỹ cứu trợ cho đến nay."
  },
  {
    "id": 712,
    "sentence": "He ______ (not respond) to any of my emails yet.",
    "verb": "not respond",
    "answer": "has not responded / hasn't responded",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "yet"
    ],
    "vi": "Anh ấy vẫn chưa trả lời bất kỳ email nào của tôi."
  },
  {
    "id": 713,
    "sentence": "We ______ (witness) remarkable progress in renewable energy this decade.",
    "verb": "witness",
    "answer": "have witnessed",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "this decade"
    ],
    "vi": "Chúng ta đã chứng kiến những tiến bộ đáng kể trong năng lượng tái tạo thập kỷ này."
  },
  {
    "id": 714,
    "sentence": "She ______ (just / complete) a rigorous training programme in data analytics.",
    "verb": "just / complete",
    "answer": "has just completed",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "just"
    ],
    "vi": "Cô ấy vừa hoàn thành một chương trình đào tạo nghiêm ngặt về phân tích dữ liệu."
  },
  {
    "id": 715,
    "sentence": "The government ______ (implement) several measures to curb inflation recently.",
    "verb": "implement",
    "answer": "has implemented",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "recently"
    ],
    "vi": "Chính phủ gần đây đã thực hiện một số biện pháp để kiềm chế lạm phát."
  },
  {
    "id": 716,
    "sentence": "I ______ (read) three research papers on this topic already.",
    "verb": "read",
    "answer": "have read",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "already"
    ],
    "vi": "Tôi đã đọc ba bài nghiên cứu về chủ đề này rồi."
  },
  {
    "id": 717,
    "sentence": "They ______ (not reach) a consensus on the key issues yet.",
    "verb": "not reach",
    "answer": "have not reached / haven't reached",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "yet"
    ],
    "vi": "Họ vẫn chưa đạt được sự đồng thuận về các vấn đề chính."
  },
  {
    "id": 718,
    "sentence": "He ______ (overcome) numerous obstacles throughout his career.",
    "verb": "overcome",
    "answer": "has overcome",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Anh ấy đã vượt qua vô số trở ngại trong suốt sự nghiệp của mình."
  },
  {
    "id": 719,
    "sentence": "We ______ (know) each other since we were undergraduates.",
    "verb": "know",
    "answer": "have known",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "since"
    ],
    "vi": "Chúng tôi đã biết nhau từ khi còn là sinh viên đại học."
  },
  {
    "id": 720,
    "sentence": "She ______ (publish) five peer-reviewed articles in international journals.",
    "verb": "publish",
    "answer": "has published",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Cô ấy đã xuất bản năm bài báo được phản biện trên các tạp chí quốc tế."
  },
  {
    "id": 721,
    "sentence": "The city ______ (undergo) significant urban transformation in recent years.",
    "verb": "undergo",
    "answer": "has undergone",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "in recent years"
    ],
    "vi": "Thành phố đã trải qua sự chuyển mình đô thị đáng kể trong những năm gần đây."
  },
  {
    "id": 722,
    "sentence": "I ______ (not visit) that museum since it was renovated.",
    "verb": "not visit",
    "answer": "have not visited / haven't visited",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "since"
    ],
    "vi": "Tôi chưa đến bảo tàng đó kể từ khi nó được cải tạo."
  },
  {
    "id": 723,
    "sentence": "They ______ (already / finalise) the terms of the agreement.",
    "verb": "already / finalise",
    "answer": "have already finalised",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "already"
    ],
    "vi": "Họ đã hoàn tất các điều khoản của thỏa thuận rồi."
  },
  {
    "id": 724,
    "sentence": "He ______ (acquire) valuable experience working in multicultural teams.",
    "verb": "acquire",
    "answer": "has acquired",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Anh ấy đã tích lũy được kinh nghiệm quý báu khi làm việc trong các nhóm đa văn hóa."
  },
  {
    "id": 725,
    "sentence": "We ______ (see) a sharp decline in plastic waste this year.",
    "verb": "see",
    "answer": "have seen",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "this year"
    ],
    "vi": "Chúng ta đã chứng kiến sự sụt giảm mạnh lượng rác thải nhựa trong năm nay."
  },
  {
    "id": 726,
    "sentence": "She ______ (never / regret) her decision to pursue higher education abroad.",
    "verb": "never / regret",
    "answer": "has never regretted",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "never"
    ],
    "vi": "Cô ấy chưa bao giờ hối hận về quyết định theo đuổi giáo dục đại học ở nước ngoài."
  },
  {
    "id": 727,
    "sentence": "The organisation ______ (support) underprivileged communities for decades.",
    "verb": "support",
    "answer": "has supported",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "for"
    ],
    "vi": "Tổ chức đã hỗ trợ các cộng đồng thiệt thòi trong nhiều thập kỷ."
  },
  {
    "id": 728,
    "sentence": "I ______ (just / receive) confirmation of my flight booking.",
    "verb": "just / receive",
    "answer": "have just received",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "just"
    ],
    "vi": "Tôi vừa nhận được xác nhận đặt vé máy bay."
  },
  {
    "id": 729,
    "sentence": "They ______ (not disclose) the full details of the investigation yet.",
    "verb": "not disclose",
    "answer": "have not disclosed / haven't disclosed",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "yet"
    ],
    "vi": "Họ vẫn chưa công bố đầy đủ chi tiết cuộc điều tra."
  },
  {
    "id": 730,
    "sentence": "He ______ (build) a solid reputation as a reliable consultant.",
    "verb": "build",
    "answer": "has built",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Anh ấy đã xây dựng được uy tín vững chắc với tư cách là một chuyên gia tư vấn đáng tin cậy."
  },
  {
    "id": 731,
    "sentence": "We ______ (experience) several unexpected challenges this quarter.",
    "verb": "experience",
    "answer": "have experienced",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "this quarter"
    ],
    "vi": "Chúng tôi đã trải qua một số thách thức bất ngờ trong quý này."
  },
  {
    "id": 732,
    "sentence": "She ______ (master) advanced statistical methods during her master's programme.",
    "verb": "master",
    "answer": "has mastered",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Cô ấy đã thành thạo các phương pháp thống kê nâng cao trong chương trình thạc sĩ."
  },
  {
    "id": 733,
    "sentence": "The team ______ (already / identify) the root cause of the problem.",
    "verb": "already / identify",
    "answer": "has already identified",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "already"
    ],
    "vi": "Nhóm đã xác định được nguyên nhân gốc rễ của vấn đề rồi."
  },
  {
    "id": 734,
    "sentence": "I ______ (not hear) from him since he moved overseas.",
    "verb": "not hear",
    "answer": "have not heard / haven't heard",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "since"
    ],
    "vi": "Tôi không nhận được tin gì từ anh ấy kể từ khi anh ấy chuyển ra nước ngoài."
  },
  {
    "id": 735,
    "sentence": "They ______ (launch) an innovative campaign to promote literacy.",
    "verb": "launch",
    "answer": "have launched",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Họ đã khởi động một chiến dịch sáng tạo nhằm thúc đẩy xóa mù chữ."
  },
  {
    "id": 736,
    "sentence": "He ______ (dedicate) his entire career to environmental conservation.",
    "verb": "dedicate",
    "answer": "has dedicated",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Anh ấy đã cống hiến toàn bộ sự nghiệp cho công tác bảo tồn môi trường."
  },
  {
    "id": 737,
    "sentence": "We ______ (make) substantial progress towards our sustainability goals.",
    "verb": "make",
    "answer": "have made",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Chúng tôi đã đạt được tiến bộ đáng kể hướng tới các mục tiêu bền vững."
  },
  {
    "id": 738,
    "sentence": "She ______ (never / consider) relocating to another country before.",
    "verb": "never / consider",
    "answer": "has never considered",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "never",
      "before"
    ],
    "vi": "Cô ấy chưa bao giờ cân nhắc việc chuyển đến một quốc gia khác trước đây."
  },
  {
    "id": 739,
    "sentence": "The report ______ (highlight) several critical areas for improvement.",
    "verb": "highlight",
    "answer": "has highlighted",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Báo cáo đã nêu bật một số lĩnh vực quan trọng cần cải thiện."
  },
  {
    "id": 740,
    "sentence": "I ______ (complete) all the mandatory modules of the course.",
    "verb": "complete",
    "answer": "have completed",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Tôi đã hoàn thành tất cả các học phần bắt buộc của khóa học."
  },
  {
    "id": 741,
    "sentence": "They ______ (not resolve) the dispute amicably yet.",
    "verb": "not resolve",
    "answer": "have not resolved / haven't resolved",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "yet"
    ],
    "vi": "Họ vẫn chưa giải quyết tranh chấp một cách hòa giải."
  },
  {
    "id": 742,
    "sentence": "He ______ (gain) recognition for his contributions to medical research.",
    "verb": "gain",
    "answer": "has gained",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Anh ấy đã được công nhận nhờ những đóng góp cho nghiên cứu y học."
  },
  {
    "id": 743,
    "sentence": "We ______ (observe) a gradual improvement in student performance.",
    "verb": "observe",
    "answer": "have observed",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Chúng tôi đã quan sát thấy sự cải thiện dần dần trong kết quả học tập của sinh viên."
  },
  {
    "id": 744,
    "sentence": "She ______ (just / return) from an intensive workshop on leadership.",
    "verb": "just / return",
    "answer": "has just returned",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "just"
    ],
    "vi": "Cô ấy vừa trở về từ một hội thảo chuyên sâu về lãnh đạo."
  },
  {
    "id": 745,
    "sentence": "The authorities ______ (issue) a new set of guidelines for remote work.",
    "verb": "issue",
    "answer": "have issued",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Cơ quan chức năng đã ban hành một bộ hướng dẫn mới về làm việc từ xa."
  },
  {
    "id": 746,
    "sentence": "I ______ (not finish) reading the entire report yet.",
    "verb": "not finish",
    "answer": "have not finished / haven't finished",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "yet"
    ],
    "vi": "Tôi vẫn chưa đọc xong toàn bộ báo cáo."
  },
  {
    "id": 747,
    "sentence": "They ______ (establish) a strong partnership with local communities.",
    "verb": "establish",
    "answer": "have established",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Họ đã thiết lập quan hệ đối tác vững chắc với các cộng đồng địa phương."
  },
  {
    "id": 748,
    "sentence": "He ______ (overcome) his fear of public speaking through consistent practice.",
    "verb": "overcome",
    "answer": "has overcome",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Anh ấy đã vượt qua nỗi sợ nói trước công chúng nhờ luyện tập kiên trì."
  },
  {
    "id": 749,
    "sentence": "He ______ (break) his arm so he can't play football.",
    "verb": "break",
    "answer": "has broken",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [],
    "vi": "Anh ấy đã bị gãy tay nên không thể chơi bóng đá."
  },
  {
    "id": 750,
    "sentence": "We ______ (know) each other for ten years.",
    "verb": "know",
    "answer": "have known",
    "blanks": 1,
    "tense": "Present Perfect",
    "explanation": "Hành động đã xảy ra trong quá khứ nhưng còn liên quan đến hiện tại (trải nghiệm, kết quả hiện tại). Dấu hiệu: already, just, yet, ever, never, for, since, so far, recently, this week/month...",
    "signals": [
      "for"
    ],
    "vi": "Chúng tôi đã biết nhau được mười năm."
  },
  {
    "id": 751,
    "sentence": "She ______ (wait) for the bus for 20 minutes.",
    "verb": "wait",
    "answer": "has been waiting",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Cô ấy đã đợi xe buýt được 20 phút."
  },
  {
    "id": 752,
    "sentence": "I ______ (study) English for two hours.",
    "verb": "study",
    "answer": "have been studying",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Tôi đã học tiếng Anh được hai giờ."
  },
  {
    "id": 753,
    "sentence": "They ______ (live) here since 2018.",
    "verb": "live",
    "answer": "have been living",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since"
    ],
    "vi": "Họ đã sống ở đây từ năm 2018."
  },
  {
    "id": 754,
    "sentence": "He ______ (work) on this project all morning.",
    "verb": "work",
    "answer": "has been working",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "all morning"
    ],
    "vi": "Anh ấy đã làm việc trên dự án này cả buổi sáng."
  },
  {
    "id": 755,
    "sentence": "She ______ (work) on this research project for the past eighteen months.",
    "verb": "work",
    "answer": "has been working",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for the past"
    ],
    "vi": "Cô ấy đã làm dự án nghiên cứu này suốt mười tám tháng qua."
  },
  {
    "id": 756,
    "sentence": "It ______ (rain) since early this morning.",
    "verb": "rain",
    "answer": "has been raining",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since"
    ],
    "vi": "Trời đã mưa từ sáng sớm."
  },
  {
    "id": 757,
    "sentence": "She ______ (feel) unwell lately.",
    "verb": "feel",
    "answer": "has been feeling",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "lately"
    ],
    "vi": "Cô ấy cảm thấy không khỏe gần đây."
  },
  {
    "id": 758,
    "sentence": "I ______ (look) for my glasses everywhere.",
    "verb": "look",
    "answer": "have been looking",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Tôi đã tìm kính của mình khắp mọi nơi."
  },
  {
    "id": 759,
    "sentence": "They ______ (practise) the piano since 9 a.m.",
    "verb": "practise",
    "answer": "have been practising",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since"
    ],
    "vi": "Họ đã luyện piano từ 9 giờ sáng."
  },
  {
    "id": 760,
    "sentence": "I ______ (try) to contact the supplier since early this morning.",
    "verb": "try",
    "answer": "have been trying",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since"
    ],
    "vi": "Tôi đã cố liên lạc với nhà cung cấp từ sáng sớm nay."
  },
  {
    "id": 761,
    "sentence": "They ______ (campaign) for better public transport for several years.",
    "verb": "campaign",
    "answer": "have been campaigning",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Họ đã vận động cải thiện giao thông công cộng trong nhiều năm."
  },
  {
    "id": 762,
    "sentence": "He ______ (feel) increasingly overwhelmed by his workload lately.",
    "verb": "feel",
    "answer": "has been feeling",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "lately"
    ],
    "vi": "Gần đây anh ấy ngày càng cảm thấy bị khối lượng công việc đè nặng."
  },
  {
    "id": 763,
    "sentence": "We ______ (negotiate) the terms of the contract for weeks.",
    "verb": "negotiate",
    "answer": "have been negotiating",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Chúng tôi đã đàm phán các điều khoản hợp đồng suốt nhiều tuần."
  },
  {
    "id": 764,
    "sentence": "The company ______ (invest) heavily in digital transformation recently.",
    "verb": "invest",
    "answer": "has been investing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "recently"
    ],
    "vi": "Công ty gần đây đã đầu tư mạnh vào chuyển đổi số."
  },
  {
    "id": 765,
    "sentence": "She ______ (practise) the piano for three hours every day this month.",
    "verb": "practise",
    "answer": "has been practising",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "this month"
    ],
    "vi": "Cô ấy đã luyện piano ba giờ mỗi ngày trong tháng này."
  },
  {
    "id": 766,
    "sentence": "I ______ (wait) for a response from the admissions office for over a month.",
    "verb": "wait",
    "answer": "have been waiting",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for over"
    ],
    "vi": "Tôi đã đợi phản hồi từ phòng tuyển sinh hơn một tháng."
  },
  {
    "id": 767,
    "sentence": "They ______ (monitor) the environmental impact of the project closely.",
    "verb": "monitor",
    "answer": "have been monitoring",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Họ đã theo dõi chặt chẽ tác động môi trường của dự án."
  },
  {
    "id": 768,
    "sentence": "He ______ (study) for his professional certification since last January.",
    "verb": "study",
    "answer": "has been studying",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since"
    ],
    "vi": "Anh ấy đã học để lấy chứng chỉ nghề nghiệp từ tháng Một năm ngoái."
  },
  {
    "id": 769,
    "sentence": "We ______ (experience) intermittent network issues all week.",
    "verb": "experience",
    "answer": "have been experiencing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "all week"
    ],
    "vi": "Chúng tôi đã gặp sự cố mạng không liên tục suốt cả tuần."
  },
  {
    "id": 770,
    "sentence": "She ______ (write) her doctoral dissertation for nearly two years.",
    "verb": "write",
    "answer": "has been writing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Cô ấy đã viết luận án tiến sĩ gần hai năm."
  },
  {
    "id": 771,
    "sentence": "The team ______ (collaborate) with international experts on this initiative.",
    "verb": "collaborate",
    "answer": "has been collaborating",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Nhóm đã hợp tác với các chuyên gia quốc tế về sáng kiến này."
  },
  {
    "id": 772,
    "sentence": "I ______ (consider) a career change for quite some time.",
    "verb": "consider",
    "answer": "have been considering",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Tôi đã cân nhắc việc chuyển nghề trong khá lâu rồi."
  },
  {
    "id": 773,
    "sentence": "They ______ (renovate) the old library building since the beginning of the year.",
    "verb": "renovate",
    "answer": "have been renovating",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since"
    ],
    "vi": "Họ đã cải tạo tòa nhà thư viện cũ từ đầu năm."
  },
  {
    "id": 774,
    "sentence": "He ______ (complain) about the noise from the construction site for days.",
    "verb": "complain",
    "answer": "has been complaining",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Anh ấy đã phàn nàn về tiếng ồn từ công trường xây dựng suốt nhiều ngày."
  },
  {
    "id": 775,
    "sentence": "We ______ (see) a steady increase in online engagement lately.",
    "verb": "see",
    "answer": "have been seeing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "lately"
    ],
    "vi": "Gần đây chúng tôi đã chứng kiến sự gia tăng đều đặn về mức độ tương tác trực tuyến."
  },
  {
    "id": 776,
    "sentence": "She ______ (recover) from a severe illness for the past few months.",
    "verb": "recover",
    "answer": "has been recovering",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for the past"
    ],
    "vi": "Cô ấy đã hồi phục sau căn bệnh nặng trong vài tháng qua."
  },
  {
    "id": 777,
    "sentence": "The researchers ______ (collect) data from multiple sources for this study.",
    "verb": "collect",
    "answer": "have been collecting",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Các nhà nghiên cứu đã thu thập dữ liệu từ nhiều nguồn cho nghiên cứu này."
  },
  {
    "id": 778,
    "sentence": "I ______ (look) for a more sustainable lifestyle for a while now.",
    "verb": "look",
    "answer": "have been looking",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for a while"
    ],
    "vi": "Tôi đã tìm kiếm một lối sống bền vững hơn một thời gian rồi."
  },
  {
    "id": 779,
    "sentence": "They ______ (develop) an innovative solution to reduce food waste.",
    "verb": "develop",
    "answer": "have been developing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Họ đã phát triển một giải pháp sáng tạo để giảm lãng phí thực phẩm."
  },
  {
    "id": 780,
    "sentence": "He ______ (train) intensively for the upcoming marathon.",
    "verb": "train",
    "answer": "has been training",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Anh ấy đã tập luyện chuyên sâu cho cuộc marathon sắp tới."
  },
  {
    "id": 781,
    "sentence": "We ______ (discuss) this matter repeatedly without reaching a conclusion.",
    "verb": "discuss",
    "answer": "have been discussing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Chúng tôi đã thảo luận vấn đề này nhiều lần mà chưa đi đến kết luận."
  },
  {
    "id": 782,
    "sentence": "She ______ (teach) underprivileged children in rural areas for years.",
    "verb": "teach",
    "answer": "has been teaching",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Cô ấy đã dạy trẻ em thiệt thòi ở vùng nông thôn trong nhiều năm."
  },
  {
    "id": 783,
    "sentence": "The authorities ______ (investigate) the cause of the accident thoroughly.",
    "verb": "investigate",
    "answer": "have been investigating",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Cơ quan chức năng đã điều tra kỹ lưỡng nguyên nhân vụ tai nạn."
  },
  {
    "id": 784,
    "sentence": "I ______ (struggle) with time management since I started this new role.",
    "verb": "struggle",
    "answer": "have been struggling",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since"
    ],
    "vi": "Tôi đã gặp khó khăn với quản lý thời gian kể từ khi bắt đầu vai trò mới này."
  },
  {
    "id": 785,
    "sentence": "They ______ (promote) gender equality in the workplace for over a decade.",
    "verb": "promote",
    "answer": "have been promoting",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for over"
    ],
    "vi": "Họ đã thúc đẩy bình đẳng giới tại nơi làm việc hơn một thập kỷ."
  },
  {
    "id": 786,
    "sentence": "He ______ (live) abroad for most of his adult life.",
    "verb": "live",
    "answer": "has been living",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Anh ấy đã sống ở nước ngoài trong phần lớn cuộc đời trưởng thành của mình."
  },
  {
    "id": 787,
    "sentence": "We ______ (wait) patiently for the final decision from the committee.",
    "verb": "wait",
    "answer": "have been waiting",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Chúng tôi đã kiên nhẫn chờ quyết định cuối cùng từ ủy ban."
  },
  {
    "id": 788,
    "sentence": "She ______ (participate) in various volunteer programmes recently.",
    "verb": "participate",
    "answer": "has been participating",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "recently"
    ],
    "vi": "Cô ấy gần đây đã tham gia nhiều chương trình tình nguyện."
  },
  {
    "id": 789,
    "sentence": "The organisation ______ (expand) its outreach efforts in remote regions.",
    "verb": "expand",
    "answer": "has been expanding",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Tổ chức đã mở rộng các nỗ lực tiếp cận ở những vùng sâu vùng xa."
  },
  {
    "id": 790,
    "sentence": "I ______ (read) extensively about artificial intelligence this year.",
    "verb": "read",
    "answer": "have been reading",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "this year"
    ],
    "vi": "Tôi đã đọc rất nhiều về trí tuệ nhân tạo trong năm nay."
  },
  {
    "id": 791,
    "sentence": "They ______ (face) considerable opposition from local residents.",
    "verb": "face",
    "answer": "have been facing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Họ đã phải đối mặt với sự phản đối đáng kể từ cư dân địa phương."
  },
  {
    "id": 792,
    "sentence": "He ______ (work) remotely for the past two years.",
    "verb": "work",
    "answer": "has been working",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for the past"
    ],
    "vi": "Anh ấy đã làm việc từ xa trong hai năm qua."
  },
  {
    "id": 793,
    "sentence": "We ______ (observe) significant changes in consumer preferences.",
    "verb": "observe",
    "answer": "have been observing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Chúng tôi đã quan sát thấy những thay đổi đáng kể trong sở thích của người tiêu dùng."
  },
  {
    "id": 794,
    "sentence": "She ______ (prepare) thoroughly for the professional examination.",
    "verb": "prepare",
    "answer": "has been preparing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Cô ấy đã chuẩn bị kỹ lưỡng cho kỳ thi chuyên môn."
  },
  {
    "id": 795,
    "sentence": "The team ______ (analyse) the feedback from stakeholders carefully.",
    "verb": "analyse",
    "answer": "has been analysing",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Nhóm đã phân tích phản hồi từ các bên liên quan một cách cẩn thận."
  },
  {
    "id": 796,
    "sentence": "I ______ (feel) more motivated since I started exercising regularly.",
    "verb": "feel",
    "answer": "have been feeling",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since"
    ],
    "vi": "Tôi cảm thấy có động lực hơn kể từ khi bắt đầu tập thể dục đều đặn."
  },
  {
    "id": 797,
    "sentence": "They ______ (build) stronger relationships with community leaders.",
    "verb": "build",
    "answer": "have been building",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Họ đã xây dựng mối quan hệ vững chắc hơn với các lãnh đạo cộng đồng."
  },
  {
    "id": 798,
    "sentence": "He ______ (search) for a permanent solution to this recurring issue.",
    "verb": "search",
    "answer": "has been searching",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [],
    "vi": "Anh ấy đã tìm kiếm một giải pháp lâu dài cho vấn đề tái diễn này."
  },
  {
    "id": 799,
    "sentence": "They ______ (practise) the piano since 9 a.m.",
    "verb": "practise",
    "answer": "have been practising",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "since"
    ],
    "vi": "Họ đã luyện piano từ 9 giờ sáng."
  },
  {
    "id": 800,
    "sentence": "He ______ (drive) for six hours without a break.",
    "verb": "drive",
    "answer": "has been driving",
    "blanks": 1,
    "tense": "Present Perfect Continuous",
    "explanation": "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục; nhấn mạnh quá trình. Dấu hiệu: for, since, all day/morning, lately, recently, how long...",
    "signals": [
      "for"
    ],
    "vi": "Anh ấy đã lái xe sáu giờ liên tục không nghỉ."
  },
  {
    "id": 801,
    "sentence": "She ______ (visit) her grandparents last weekend.",
    "verb": "visit",
    "answer": "visited",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last"
    ],
    "vi": "Cô ấy đã thăm ông bà vào cuối tuần trước."
  },
  {
    "id": 802,
    "sentence": "She ______ (graduate) from a prestigious university last year.",
    "verb": "graduate",
    "answer": "graduated",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last year"
    ],
    "vi": "Cô ấy tốt nghiệp từ một trường đại học danh tiếng năm ngoái."
  },
  {
    "id": 803,
    "sentence": "They ______ (buy) a new house in 2020.",
    "verb": "buy",
    "answer": "bought",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Họ đã mua một ngôi nhà mới vào năm 2020."
  },
  {
    "id": 804,
    "sentence": "He ______ (not come) to the party last Saturday.",
    "verb": "not come",
    "answer": "did not come / didn't come",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last"
    ],
    "vi": "Anh ấy không đến bữa tiệc thứ Bảy tuần trước."
  },
  {
    "id": 805,
    "sentence": "They ______ (launch) the new product line in March 2023.",
    "verb": "launch",
    "answer": "launched",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "in March 2023"
    ],
    "vi": "Họ ra mắt dòng sản phẩm mới vào tháng 3 năm 2023."
  },
  {
    "id": 806,
    "sentence": "She ______ (write) a letter to her friend two days ago.",
    "verb": "write",
    "answer": "wrote",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "ago"
    ],
    "vi": "Cô ấy đã viết thư cho bạn hai ngày trước."
  },
  {
    "id": 807,
    "sentence": "The train ______ (leave) at 8 a.m. yesterday.",
    "verb": "leave",
    "answer": "left",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "yesterday"
    ],
    "vi": "Chuyến tàu đã rời ga lúc 8 giờ sáng hôm qua."
  },
  {
    "id": 808,
    "sentence": "I ______ (attend) an intensive workshop on critical thinking yesterday.",
    "verb": "attend",
    "answer": "attended",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "yesterday"
    ],
    "vi": "Tôi đã tham dự một hội thảo chuyên sâu về tư duy phản biện hôm qua."
  },
  {
    "id": 809,
    "sentence": "They ______ (build) this bridge in 2015.",
    "verb": "build",
    "answer": "built",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Họ đã xây cây cầu này vào năm 2015."
  },
  {
    "id": 810,
    "sentence": "He ______ (lose) his wallet on the bus yesterday.",
    "verb": "lose",
    "answer": "lost",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "yesterday"
    ],
    "vi": "Anh ấy đã làm mất ví trên xe buýt hôm qua."
  },
  {
    "id": 811,
    "sentence": "He ______ (not accept) the initial offer from the company.",
    "verb": "not accept",
    "answer": "did not accept / didn't accept",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Anh ấy đã không chấp nhận đề nghị ban đầu từ công ty."
  },
  {
    "id": 812,
    "sentence": "The committee ______ (approve) the revised budget two weeks ago.",
    "verb": "approve",
    "answer": "approved",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "two weeks ago"
    ],
    "vi": "Ủy ban đã phê duyệt ngân sách đã sửa đổi hai tuần trước."
  },
  {
    "id": 813,
    "sentence": "We ______ (encounter) unexpected difficulties during the field trip.",
    "verb": "encounter",
    "answer": "encountered",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Chúng tôi đã gặp phải những khó khăn bất ngờ trong chuyến thực địa."
  },
  {
    "id": 814,
    "sentence": "She ______ (resign) from her position after ten years of service.",
    "verb": "resign",
    "answer": "resigned",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "after"
    ],
    "vi": "Cô ấy đã từ chức sau mười năm làm việc."
  },
  {
    "id": 815,
    "sentence": "They ______ (publish) a groundbreaking study on climate adaptation.",
    "verb": "publish",
    "answer": "published",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Họ đã xuất bản một nghiên cứu đột phá về thích ứng khí hậu."
  },
  {
    "id": 816,
    "sentence": "I ______ (complete) the online certification course last month.",
    "verb": "complete",
    "answer": "completed",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last month"
    ],
    "vi": "Tôi đã hoàn thành khóa học chứng chỉ trực tuyến tháng trước."
  },
  {
    "id": 817,
    "sentence": "He ______ (not realise) the full implications of his decision at the time.",
    "verb": "not realise",
    "answer": "did not realise / didn't realise",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "at the time"
    ],
    "vi": "Lúc đó anh ấy đã không nhận ra hết những hệ quả của quyết định của mình."
  },
  {
    "id": 818,
    "sentence": "The government ______ (introduce) new legislation to protect biodiversity.",
    "verb": "introduce",
    "answer": "introduced",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Chính phủ đã ban hành luật mới để bảo vệ đa dạng sinh học."
  },
  {
    "id": 819,
    "sentence": "We ______ (spend) the entire weekend preparing for the presentation.",
    "verb": "spend",
    "answer": "spent",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Chúng tôi đã dành cả cuối tuần để chuẩn bị bài thuyết trình."
  },
  {
    "id": 820,
    "sentence": "She ______ (receive) a prestigious award for her contributions to science.",
    "verb": "receive",
    "answer": "received",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Cô ấy đã nhận được một giải thưởng danh giá vì những đóng góp cho khoa học."
  },
  {
    "id": 821,
    "sentence": "They ______ (cancel) the outdoor event due to severe weather conditions.",
    "verb": "cancel",
    "answer": "cancelled",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Họ đã hủy sự kiện ngoài trời vì điều kiện thời tiết khắc nghiệt."
  },
  {
    "id": 822,
    "sentence": "I ______ (meet) the keynote speaker at the conference last Friday.",
    "verb": "meet",
    "answer": "met",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last Friday"
    ],
    "vi": "Tôi đã gặp diễn giả chính tại hội nghị vào thứ Sáu tuần trước."
  },
  {
    "id": 823,
    "sentence": "He ______ (overcome) his initial reluctance and joined the project.",
    "verb": "overcome",
    "answer": "overcame",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Anh ấy đã vượt qua sự do dự ban đầu và tham gia dự án."
  },
  {
    "id": 824,
    "sentence": "The company ______ (relocate) its headquarters to a more central location.",
    "verb": "relocate",
    "answer": "relocated",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Công ty đã chuyển trụ sở đến một vị trí trung tâm hơn."
  },
  {
    "id": 825,
    "sentence": "We ______ (not anticipate) such a strong reaction from the public.",
    "verb": "not anticipate",
    "answer": "did not anticipate / didn't anticipate",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Chúng tôi đã không lường trước phản ứng mạnh mẽ đến vậy từ công chúng."
  },
  {
    "id": 826,
    "sentence": "She ______ (volunteer) at a local shelter throughout the summer.",
    "verb": "volunteer",
    "answer": "volunteered",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Cô ấy đã tình nguyện tại một trung tâm bảo trợ địa phương suốt mùa hè."
  },
  {
    "id": 827,
    "sentence": "They ______ (announce) the merger of the two companies yesterday morning.",
    "verb": "announce",
    "answer": "announced",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "yesterday"
    ],
    "vi": "Họ đã công bố việc sáp nhập hai công ty vào sáng hôm qua."
  },
  {
    "id": 828,
    "sentence": "I ______ (submit) my application well before the deadline.",
    "verb": "submit",
    "answer": "submitted",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "before"
    ],
    "vi": "Tôi đã nộp hồ sơ trước hạn nộp khá lâu."
  },
  {
    "id": 829,
    "sentence": "He ______ (acquire) the necessary qualifications through hard work.",
    "verb": "acquire",
    "answer": "acquired",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Anh ấy đã đạt được các bằng cấp cần thiết nhờ sự nỗ lực."
  },
  {
    "id": 830,
    "sentence": "The researchers ______ (discover) a new species of insect in the rainforest.",
    "verb": "discover",
    "answer": "discovered",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Các nhà nghiên cứu đã phát hiện một loài côn trùng mới trong rừng mưa."
  },
  {
    "id": 831,
    "sentence": "We ______ (discuss) the proposal thoroughly before making a decision.",
    "verb": "discuss",
    "answer": "discussed",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "before"
    ],
    "vi": "Chúng tôi đã thảo luận kỹ lưỡng đề xuất trước khi đưa ra quyết định."
  },
  {
    "id": 832,
    "sentence": "She ______ (not expect) to receive such positive feedback.",
    "verb": "not expect",
    "answer": "did not expect / didn't expect",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Cô ấy đã không ngờ nhận được phản hồi tích cực đến vậy."
  },
  {
    "id": 833,
    "sentence": "They ______ (organise) a successful fundraising campaign last autumn.",
    "verb": "organise",
    "answer": "organised",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last autumn"
    ],
    "vi": "Họ đã tổ chức một chiến dịch gây quỹ thành công vào mùa thu năm ngoái."
  },
  {
    "id": 834,
    "sentence": "I ______ (attend) a series of lectures on sustainable development.",
    "verb": "attend",
    "answer": "attended",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Tôi đã tham dự một loạt bài giảng về phát triển bền vững."
  },
  {
    "id": 835,
    "sentence": "He ______ (persuade) the board to allocate additional funding.",
    "verb": "persuade",
    "answer": "persuaded",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Anh ấy đã thuyết phục hội đồng phân bổ thêm kinh phí."
  },
  {
    "id": 836,
    "sentence": "The team ______ (achieve) all its targets for the previous quarter.",
    "verb": "achieve",
    "answer": "achieved",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Nhóm đã đạt được tất cả các mục tiêu của quý trước."
  },
  {
    "id": 837,
    "sentence": "We ______ (witness) a historic moment during the ceremony.",
    "verb": "witness",
    "answer": "witnessed",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Chúng tôi đã chứng kiến một khoảnh khắc lịch sử trong buổi lễ."
  },
  {
    "id": 838,
    "sentence": "She ______ (decline) the invitation due to a prior commitment.",
    "verb": "decline",
    "answer": "declined",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Cô ấy đã từ chối lời mời vì đã có lịch hẹn trước."
  },
  {
    "id": 839,
    "sentence": "They ______ (implement) the new policy across all departments.",
    "verb": "implement",
    "answer": "implemented",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Họ đã áp dụng chính sách mới trên tất cả các phòng ban."
  },
  {
    "id": 840,
    "sentence": "I ______ (not realise) how complex the issue was until I investigated further.",
    "verb": "not realise",
    "answer": "did not realise / didn't realise",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "until"
    ],
    "vi": "Tôi đã không nhận ra vấn đề phức tạp đến mức nào cho đến khi điều tra sâu hơn."
  },
  {
    "id": 841,
    "sentence": "He ______ (contribute) significantly to the success of the initiative.",
    "verb": "contribute",
    "answer": "contributed",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Anh ấy đã đóng góp đáng kể vào thành công của sáng kiến."
  },
  {
    "id": 842,
    "sentence": "The authorities ______ (impose) temporary restrictions during the crisis.",
    "verb": "impose",
    "answer": "imposed",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Cơ quan chức năng đã áp đặt các hạn chế tạm thời trong cuộc khủng hoảng."
  },
  {
    "id": 843,
    "sentence": "We ______ (celebrate) the team's outstanding achievements last night.",
    "verb": "celebrate",
    "answer": "celebrated",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last night"
    ],
    "vi": "Chúng tôi đã ăn mừng những thành tựu xuất sắc của nhóm tối qua."
  },
  {
    "id": 844,
    "sentence": "She ______ (complete) her internship at a leading research institute.",
    "verb": "complete",
    "answer": "completed",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Cô ấy đã hoàn thành kỳ thực tập tại một viện nghiên cứu hàng đầu."
  },
  {
    "id": 845,
    "sentence": "They ______ (resolve) the conflict through constructive dialogue.",
    "verb": "resolve",
    "answer": "resolved",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Họ đã giải quyết xung đột thông qua đối thoại mang tính xây dựng."
  },
  {
    "id": 846,
    "sentence": "I ______ (purchase) a new laptop for my postgraduate studies.",
    "verb": "purchase",
    "answer": "purchased",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Tôi đã mua một chiếc laptop mới cho việc học sau đại học."
  },
  {
    "id": 847,
    "sentence": "He ______ (not mention) the incident during the meeting.",
    "verb": "not mention",
    "answer": "did not mention / didn't mention",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Anh ấy đã không đề cập đến sự việc trong cuộc họp."
  },
  {
    "id": 848,
    "sentence": "I ______ (see) that movie last month.",
    "verb": "see",
    "answer": "saw",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "last month"
    ],
    "vi": "Tôi đã xem bộ phim đó tháng trước."
  },
  {
    "id": 849,
    "sentence": "They ______ (build) this bridge in 2015.",
    "verb": "build",
    "answer": "built",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [],
    "vi": "Họ đã xây cây cầu này vào năm 2015."
  },
  {
    "id": 850,
    "sentence": "He ______ (lose) his wallet on the bus yesterday.",
    "verb": "lose",
    "answer": "lost",
    "blanks": 1,
    "tense": "Past Simple",
    "explanation": "Hành động đã xảy ra và kết thúc trong quá khứ, thời gian xác định. Dấu hiệu: yesterday, last..., ago, in + past year, when + past, this morning (đã qua)...",
    "signals": [
      "yesterday"
    ],
    "vi": "Anh ấy đã làm mất ví trên xe buýt hôm qua."
  },
  {
    "id": 851,
    "sentence": "She ______ (watch) TV when I called her.",
    "verb": "watch",
    "answer": "was watching",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Cô ấy đang xem TV khi tôi gọi điện."
  },
  {
    "id": 852,
    "sentence": "She ______ (deliver) a presentation when the fire alarm went off.",
    "verb": "deliver",
    "answer": "was delivering",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Cô ấy đang thuyết trình thì chuông báo cháy vang lên."
  },
  {
    "id": 853,
    "sentence": "They ______ (discuss) the budget allocation at 3 p.m. yesterday.",
    "verb": "discuss",
    "answer": "were discussing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "at 3 p.m. yesterday"
    ],
    "vi": "Họ đang thảo luận về phân bổ ngân sách lúc 3 giờ chiều hôm qua."
  },
  {
    "id": 854,
    "sentence": "I ______ (not pay) attention when the teacher explained the key concept.",
    "verb": "not pay",
    "answer": "was not paying / wasn't paying",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Tôi đã không chú ý khi giáo viên giải thích khái niệm quan trọng."
  },
  {
    "id": 855,
    "sentence": "We ______ (have) dinner at 7 p.m. last night.",
    "verb": "have",
    "answer": "were having",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "last night"
    ],
    "vi": "Chúng tôi đang ăn tối lúc 7 giờ tối hôm qua."
  },
  {
    "id": 856,
    "sentence": "The children ______ (sleep) when their parents arrived.",
    "verb": "sleep",
    "answer": "were sleeping",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Bọn trẻ đang ngủ khi bố mẹ về đến."
  },
  {
    "id": 857,
    "sentence": "She ______ (cook) dinner when the guests arrived.",
    "verb": "cook",
    "answer": "was cooking",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Cô ấy đang nấu bữa tối khi khách đến."
  },
  {
    "id": 858,
    "sentence": "I ______ (wait) for the bus at that time.",
    "verb": "wait",
    "answer": "was waiting",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "at that time"
    ],
    "vi": "Tôi đang đợi xe buýt vào thời điểm đó."
  },
  {
    "id": 859,
    "sentence": "They ______ (discuss) the problem when the boss entered.",
    "verb": "discuss",
    "answer": "were discussing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Họ đang thảo luận vấn đề thì sếp bước vào."
  },
  {
    "id": 860,
    "sentence": "He ______ (not listen) carefully so he missed the information.",
    "verb": "not listen",
    "answer": "was not listening / wasn't listening",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "Anh ấy không lắng nghe cẩn thận nên đã bỏ lỡ thông tin."
  },
  {
    "id": 861,
    "sentence": "He ______ (drive) home when he received the urgent phone call.",
    "verb": "drive",
    "answer": "was driving",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Anh ấy đang lái xe về nhà thì nhận được cuộc gọi khẩn cấp."
  },
  {
    "id": 862,
    "sentence": "We ______ (prepare) the conference venue while the speakers arrived.",
    "verb": "prepare",
    "answer": "were preparing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "while"
    ],
    "vi": "Chúng tôi đang chuẩn bị địa điểm hội nghị trong khi các diễn giả đến."
  },
  {
    "id": 863,
    "sentence": "The children ______ (play) quietly in the garden at that moment.",
    "verb": "play",
    "answer": "were playing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "at that moment"
    ],
    "vi": "Lúc đó lũ trẻ đang chơi đùa yên tĩnh trong vườn."
  },
  {
    "id": 864,
    "sentence": "She ______ (write) her final report when the computer crashed.",
    "verb": "write",
    "answer": "was writing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Cô ấy đang viết báo cáo cuối cùng thì máy tính bị treo."
  },
  {
    "id": 865,
    "sentence": "They ______ (negotiate) the terms of the deal throughout the afternoon.",
    "verb": "negotiate",
    "answer": "were negotiating",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "throughout the afternoon"
    ],
    "vi": "Họ đã đàm phán các điều khoản của thỏa thuận suốt buổi chiều."
  },
  {
    "id": 866,
    "sentence": "I ______ (feel) rather anxious before the interview started.",
    "verb": "feel",
    "answer": "was feeling",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "before"
    ],
    "vi": "Tôi đang cảm thấy khá lo lắng trước khi buổi phỏng vấn bắt đầu."
  },
  {
    "id": 867,
    "sentence": "He ______ (not listen) carefully during the safety briefing.",
    "verb": "not listen",
    "answer": "was not listening / wasn't listening",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "Anh ấy đã không lắng nghe kỹ trong buổi hướng dẫn an toàn."
  },
  {
    "id": 868,
    "sentence": "We ______ (wait) for the delayed flight at the airport all evening.",
    "verb": "wait",
    "answer": "were waiting",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "all evening"
    ],
    "vi": "Chúng tôi đã đợi chuyến bay bị hoãn tại sân bay suốt buổi tối."
  },
  {
    "id": 869,
    "sentence": "She ______ (conduct) an interview when her phone rang.",
    "verb": "conduct",
    "answer": "was conducting",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Cô ấy đang thực hiện phỏng vấn thì điện thoại reo."
  },
  {
    "id": 870,
    "sentence": "The engineers ______ (test) the new prototype at that precise moment.",
    "verb": "test",
    "answer": "were testing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "at that precise moment"
    ],
    "vi": "Các kỹ sư đang thử nghiệm nguyên mẫu mới đúng vào lúc đó."
  },
  {
    "id": 871,
    "sentence": "I ______ (read) an interesting article when you called me.",
    "verb": "read",
    "answer": "was reading",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Tôi đang đọc một bài báo thú vị thì bạn gọi cho tôi."
  },
  {
    "id": 872,
    "sentence": "They ______ (argue) about the best approach to the problem.",
    "verb": "argue",
    "answer": "were arguing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "Họ đang tranh luận về cách tiếp cận tốt nhất cho vấn đề."
  },
  {
    "id": 873,
    "sentence": "He ______ (jog) in the park when it started to pour with rain.",
    "verb": "jog",
    "answer": "was jogging",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Anh ấy đang chạy bộ trong công viên thì trời đột nhiên mưa xối xả."
  },
  {
    "id": 874,
    "sentence": "We ______ (analyse) the survey data throughout the previous week.",
    "verb": "analyse",
    "answer": "were analysing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "throughout the previous week"
    ],
    "vi": "Chúng tôi đã phân tích dữ liệu khảo sát suốt tuần trước."
  },
  {
    "id": 875,
    "sentence": "She ______ (not feel) well so she decided to stay at home.",
    "verb": "not feel",
    "answer": "was not feeling / wasn't feeling",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "Cô ấy đang cảm thấy không khỏe nên quyết định ở nhà."
  },
  {
    "id": 876,
    "sentence": "The students ______ (revise) for their exams when the power went out.",
    "verb": "revise",
    "answer": "were revising",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Sinh viên đang ôn thi thì bị mất điện."
  },
  {
    "id": 877,
    "sentence": "I ______ (consider) several options while waiting for their response.",
    "verb": "consider",
    "answer": "was considering",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "while"
    ],
    "vi": "Tôi đang cân nhắc một số lựa chọn trong lúc chờ phản hồi của họ."
  },
  {
    "id": 878,
    "sentence": "They ______ (install) the new equipment when the supervisor arrived.",
    "verb": "install",
    "answer": "were installing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Họ đang lắp đặt thiết bị mới thì giám sát viên đến."
  },
  {
    "id": 879,
    "sentence": "He ______ (speak) on the phone at 10 a.m. yesterday morning.",
    "verb": "speak",
    "answer": "was speaking",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "at 10 a.m. yesterday"
    ],
    "vi": "Anh ấy đang nói chuyện điện thoại lúc 10 giờ sáng hôm qua."
  },
  {
    "id": 880,
    "sentence": "We ______ (discuss) potential solutions during the entire meeting.",
    "verb": "discuss",
    "answer": "were discussing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "during"
    ],
    "vi": "Chúng tôi đã thảo luận các giải pháp tiềm năng trong suốt cuộc họp."
  },
  {
    "id": 881,
    "sentence": "She ______ (try) to finish the report before the deadline approached.",
    "verb": "try",
    "answer": "was trying",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "before"
    ],
    "vi": "Cô ấy đang cố hoàn thành báo cáo trước khi hạn nộp đến gần."
  },
  {
    "id": 882,
    "sentence": "The audience ______ (listen) attentively to the keynote speech.",
    "verb": "listen",
    "answer": "was listening",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "Khán giả đang lắng nghe chăm chú bài phát biểu chính."
  },
  {
    "id": 883,
    "sentence": "I ______ (not expect) such a detailed explanation from him.",
    "verb": "not expect",
    "answer": "was not expecting / wasn't expecting",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "Tôi đã không ngờ anh ấy giải thích chi tiết đến vậy."
  },
  {
    "id": 884,
    "sentence": "They ______ (work) on the joint project when funding was withdrawn.",
    "verb": "work",
    "answer": "were working",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Họ đang làm dự án chung thì nguồn tài trợ bị rút."
  },
  {
    "id": 885,
    "sentence": "He ______ (cross) the street when the accident occurred nearby.",
    "verb": "cross",
    "answer": "was crossing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Anh ấy đang băng qua đường thì tai nạn xảy ra gần đó."
  },
  {
    "id": 886,
    "sentence": "We ______ (celebrate) our success when the unexpected news arrived.",
    "verb": "celebrate",
    "answer": "were celebrating",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Chúng tôi đang ăn mừng thành công thì nhận được tin bất ngờ."
  },
  {
    "id": 887,
    "sentence": "She ______ (teach) a class of international students at that time.",
    "verb": "teach",
    "answer": "was teaching",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "at that time"
    ],
    "vi": "Cô ấy đang dạy một lớp sinh viên quốc tế vào lúc đó."
  },
  {
    "id": 888,
    "sentence": "The researchers ______ (collect) samples in the field all day yesterday.",
    "verb": "collect",
    "answer": "were collecting",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "all day yesterday"
    ],
    "vi": "Các nhà nghiên cứu đã thu thập mẫu tại hiện trường suốt ngày hôm qua."
  },
  {
    "id": 889,
    "sentence": "I ______ (struggle) to understand the complex theory during the lecture.",
    "verb": "struggle",
    "answer": "was struggling",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "during"
    ],
    "vi": "Tôi đang gặp khó khăn để hiểu lý thuyết phức tạp trong buổi giảng."
  },
  {
    "id": 890,
    "sentence": "They ______ (plan) their next expedition when the opportunity arose.",
    "verb": "plan",
    "answer": "were planning",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Họ đang lên kế hoạch cho chuyến thám hiểm tiếp theo thì cơ hội xuất hiện."
  },
  {
    "id": 891,
    "sentence": "He ______ (not concentrate) properly because of the noise outside.",
    "verb": "not concentrate",
    "answer": "was not concentrating / wasn't concentrating",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "Anh ấy đã không tập trung được vì tiếng ồn bên ngoài."
  },
  {
    "id": 892,
    "sentence": "We ______ (observe) the wildlife when a rare bird appeared.",
    "verb": "observe",
    "answer": "were observing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Chúng tôi đang quan sát động vật hoang dã thì một con chim quý hiếm xuất hiện."
  },
  {
    "id": 893,
    "sentence": "She ______ (prepare) dinner while her children did their homework.",
    "verb": "prepare",
    "answer": "was preparing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "while"
    ],
    "vi": "Cô ấy đang chuẩn bị bữa tối trong khi con cái làm bài tập."
  },
  {
    "id": 894,
    "sentence": "The committee ______ (review) the applications throughout the morning.",
    "verb": "review",
    "answer": "was reviewing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "throughout the morning"
    ],
    "vi": "Ủy ban đã xem xét các hồ sơ suốt buổi sáng."
  },
  {
    "id": 895,
    "sentence": "I ______ (walk) home from the library when it began to snow heavily.",
    "verb": "walk",
    "answer": "was walking",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Tôi đang đi bộ về nhà từ thư viện thì tuyết bắt đầu rơi dày."
  },
  {
    "id": 896,
    "sentence": "They ______ (debate) the ethical implications of the research findings.",
    "verb": "debate",
    "answer": "were debating",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "Họ đang tranh luận về các hệ quả đạo đức của kết quả nghiên cứu."
  },
  {
    "id": 897,
    "sentence": "He ______ (repair) the broken equipment when help finally arrived.",
    "verb": "repair",
    "answer": "was repairing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Anh ấy đang sửa thiết bị hỏng thì cuối cùng cũng có người đến giúp."
  },
  {
    "id": 898,
    "sentence": "I ______ (wait) for the bus at that time.",
    "verb": "wait",
    "answer": "was waiting",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "at that time"
    ],
    "vi": "Tôi đang đợi xe buýt vào thời điểm đó."
  },
  {
    "id": 899,
    "sentence": "They ______ (discuss) the problem when the boss entered.",
    "verb": "discuss",
    "answer": "were discussing",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [
      "when"
    ],
    "vi": "Họ đang thảo luận vấn đề thì sếp bước vào."
  },
  {
    "id": 900,
    "sentence": "He ______ (not listen) carefully so he missed the information.",
    "verb": "not listen",
    "answer": "was not listening / wasn't listening",
    "blanks": 1,
    "tense": "Past Continuous",
    "explanation": "Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động nền khi có hành động khác xen vào. Dấu hiệu: when + past simple, while, at + time past, all day yesterday...",
    "signals": [],
    "vi": "Anh ấy không lắng nghe cẩn thận nên đã bỏ lỡ thông tin."
  },
  {
    "id": 901,
    "sentence": "She ______ (already / leave) when I got there.",
    "verb": "already leave",
    "answer": "had already left",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "when",
      "already"
    ],
    "vi": "Cô ấy đã rời đi rồi khi tôi đến nơi."
  },
  {
    "id": 902,
    "sentence": "I ______ (finish) my homework before she arrived.",
    "verb": "finish",
    "answer": "had finished",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Tôi đã hoàn thành bài tập trước khi cô ấy đến."
  },
  {
    "id": 903,
    "sentence": "They ______ (never / see) that film before the trip.",
    "verb": "never see",
    "answer": "had never seen",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before",
      "never"
    ],
    "vi": "Họ chưa từng xem bộ phim đó trước chuyến đi."
  },
  {
    "id": 904,
    "sentence": "He ______ (work) at the company for five years before he resigned.",
    "verb": "work",
    "answer": "had worked",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Anh ấy đã làm việc ở công ty được năm năm trước khi từ chức."
  },
  {
    "id": 905,
    "sentence": "We ______ (just / start) eating when the phone rang.",
    "verb": "just start",
    "answer": "had just started",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "when",
      "just"
    ],
    "vi": "Chúng tôi vừa mới bắt đầu ăn thì điện thoại reo."
  },
  {
    "id": 906,
    "sentence": "She ______ (live) in Paris for two years before moving to London.",
    "verb": "live",
    "answer": "had lived",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Cô ấy đã sống ở Paris hai năm trước khi chuyển đến London."
  },
  {
    "id": 907,
    "sentence": "I ______ (not meet) him before the conference.",
    "verb": "not meet",
    "answer": "had not met / hadn't met",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Tôi chưa gặp anh ấy trước hội nghị."
  },
  {
    "id": 908,
    "sentence": "She ______ (already / leave) the office by the time I arrived.",
    "verb": "already / leave",
    "answer": "had already left",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "by the time",
      "already"
    ],
    "vi": "Cô ấy đã rời văn phòng trước khi tôi đến."
  },
  {
    "id": 909,
    "sentence": "They ______ (not finalise) the contract before the deadline passed.",
    "verb": "not finalise",
    "answer": "had not finalised / hadn't finalised",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Họ đã không hoàn tất hợp đồng trước khi hết hạn."
  },
  {
    "id": 910,
    "sentence": "We ______ (already / decide) what to do before the meeting.",
    "verb": "already decide",
    "answer": "had already decided",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before",
      "already"
    ],
    "vi": "Chúng tôi đã quyết định xong việc cần làm trước cuộc họp."
  },
  {
    "id": 911,
    "sentence": "I ______ (never / experience) such intense pressure before that presentation.",
    "verb": "never / experience",
    "answer": "had never experienced",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "never",
      "before"
    ],
    "vi": "Tôi chưa từng trải qua áp lực dữ dội như vậy trước buổi thuyết trình đó."
  },
  {
    "id": 912,
    "sentence": "He ______ (complete) all the necessary preparations before the guests arrived.",
    "verb": "complete",
    "answer": "had completed",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Anh ấy đã hoàn tất mọi sự chuẩn bị cần thiết trước khi khách đến."
  },
  {
    "id": 913,
    "sentence": "We ______ (discuss) the issue thoroughly before making the final decision.",
    "verb": "discuss",
    "answer": "had discussed",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Chúng tôi đã thảo luận kỹ lưỡng vấn đề trước khi đưa ra quyết định cuối cùng."
  },
  {
    "id": 914,
    "sentence": "She ______ (just / finish) her degree when she received the job offer.",
    "verb": "just / finish",
    "answer": "had just finished",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "just",
      "when"
    ],
    "vi": "Cô ấy vừa hoàn thành bằng cấp thì nhận được lời mời làm việc."
  },
  {
    "id": 915,
    "sentence": "They ______ (build) a strong foundation of trust before expanding the partnership.",
    "verb": "build",
    "answer": "had built",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Họ đã xây dựng nền tảng niềm tin vững chắc trước khi mở rộng quan hệ đối tác."
  },
  {
    "id": 916,
    "sentence": "I ______ (not realise) the severity of the situation until it was too late.",
    "verb": "not realise",
    "answer": "had not realised / hadn't realised",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "until"
    ],
    "vi": "Tôi đã không nhận ra mức độ nghiêm trọng của tình hình cho đến khi quá muộn."
  },
  {
    "id": 917,
    "sentence": "He ______ (acquire) substantial experience before applying for the senior role.",
    "verb": "acquire",
    "answer": "had acquired",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Anh ấy đã tích lũy được kinh nghiệm đáng kể trước khi ứng tuyển vị trí cấp cao."
  },
  {
    "id": 918,
    "sentence": "We ______ (already / submit) the proposal when they requested additional information.",
    "verb": "already / submit",
    "answer": "had already submitted",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "already",
      "when"
    ],
    "vi": "Chúng tôi đã nộp đề xuất rồi thì họ yêu cầu thêm thông tin."
  },
  {
    "id": 919,
    "sentence": "She ______ (live) in three different countries before settling in Vietnam.",
    "verb": "live",
    "answer": "had lived",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Cô ấy đã sống ở ba quốc gia khác nhau trước khi định cư tại Việt Nam."
  },
  {
    "id": 920,
    "sentence": "They ______ (not inform) anyone about the changes before the announcement.",
    "verb": "not inform",
    "answer": "had not informed / hadn't informed",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Họ đã không thông báo cho ai về những thay đổi trước khi công bố."
  },
  {
    "id": 921,
    "sentence": "I ______ (read) the entire report before the meeting commenced.",
    "verb": "read",
    "answer": "had read",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Tôi đã đọc toàn bộ báo cáo trước khi cuộc họp bắt đầu."
  },
  {
    "id": 922,
    "sentence": "He ______ (overcome) numerous challenges before achieving his goals.",
    "verb": "overcome",
    "answer": "had overcome",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Anh ấy đã vượt qua vô số thách thức trước khi đạt được mục tiêu."
  },
  {
    "id": 923,
    "sentence": "We ______ (establish) clear guidelines before the project was launched.",
    "verb": "establish",
    "answer": "had established",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Chúng tôi đã thiết lập các hướng dẫn rõ ràng trước khi dự án được khởi động."
  },
  {
    "id": 924,
    "sentence": "She ______ (never / consider) changing careers before that unexpected opportunity.",
    "verb": "never / consider",
    "answer": "had never considered",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "never",
      "before"
    ],
    "vi": "Cô ấy chưa từng cân nhắc việc chuyển nghề trước cơ hội bất ngờ đó."
  },
  {
    "id": 925,
    "sentence": "They ______ (complete) the renovation work by the time the owners returned.",
    "verb": "complete",
    "answer": "had completed",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "by the time"
    ],
    "vi": "Họ đã hoàn thành công việc cải tạo trước khi chủ nhà trở về."
  },
  {
    "id": 926,
    "sentence": "I ______ (just / arrive) home when the power outage occurred.",
    "verb": "just / arrive",
    "answer": "had just arrived",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "just",
      "when"
    ],
    "vi": "Tôi vừa về đến nhà thì bị mất điện."
  },
  {
    "id": 927,
    "sentence": "He ______ (not prepare) adequately for the interview, so he felt nervous.",
    "verb": "not prepare",
    "answer": "had not prepared / hadn't prepared",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [],
    "vi": "Anh ấy đã không chuẩn bị đầy đủ cho buổi phỏng vấn nên cảm thấy lo lắng."
  },
  {
    "id": 928,
    "sentence": "We ______ (agree) on the main points before the formal negotiations began.",
    "verb": "agree",
    "answer": "had agreed",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Chúng tôi đã thống nhất các điểm chính trước khi đàm phán chính thức bắt đầu."
  },
  {
    "id": 929,
    "sentence": "She ______ (publish) two books before she turned thirty.",
    "verb": "publish",
    "answer": "had published",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Cô ấy đã xuất bản hai cuốn sách trước khi bước sang tuổi ba mươi."
  },
  {
    "id": 930,
    "sentence": "They ______ (already / make) a decision when we presented our alternative proposal.",
    "verb": "already / make",
    "answer": "had already made",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "already",
      "when"
    ],
    "vi": "Họ đã đưa ra quyết định rồi thì chúng tôi trình bày đề xuất thay thế."
  },
  {
    "id": 931,
    "sentence": "I ______ (not expect) the results to be so conclusive.",
    "verb": "not expect",
    "answer": "had not expected / hadn't expected",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [],
    "vi": "Tôi đã không ngờ kết quả lại mang tính quyết định đến vậy."
  },
  {
    "id": 932,
    "sentence": "He ______ (gain) valuable insights from previous failures before succeeding.",
    "verb": "gain",
    "answer": "had gained",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Anh ấy đã rút ra được những bài học quý giá từ những thất bại trước đó trước khi thành công."
  },
  {
    "id": 933,
    "sentence": "We ______ (review) all the relevant documents before the audit started.",
    "verb": "review",
    "answer": "had reviewed",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Chúng tôi đã xem xét tất cả các tài liệu liên quan trước khi cuộc kiểm toán bắt đầu."
  },
  {
    "id": 934,
    "sentence": "She ______ (just / complete) her training when the opportunity arose.",
    "verb": "just / complete",
    "answer": "had just completed",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "just",
      "when"
    ],
    "vi": "Cô ấy vừa hoàn thành khóa đào tạo thì cơ hội xuất hiện."
  },
  {
    "id": 935,
    "sentence": "They ______ (not disclose) the full extent of the problem beforehand.",
    "verb": "not disclose",
    "answer": "had not disclosed / hadn't disclosed",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [],
    "vi": "Họ đã không tiết lộ đầy đủ mức độ của vấn đề trước đó."
  },
  {
    "id": 936,
    "sentence": "I ______ (meet) him several times before we officially collaborated.",
    "verb": "meet",
    "answer": "had met",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Tôi đã gặp anh ấy vài lần trước khi chúng tôi chính thức hợp tác."
  },
  {
    "id": 937,
    "sentence": "He ______ (build) a solid professional network before launching his own business.",
    "verb": "build",
    "answer": "had built",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Anh ấy đã xây dựng một mạng lưới chuyên môn vững chắc trước khi khởi nghiệp."
  },
  {
    "id": 938,
    "sentence": "We ______ (already / resolve) the technical issues by the time the clients arrived.",
    "verb": "already / resolve",
    "answer": "had already resolved",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "already",
      "by the time"
    ],
    "vi": "Chúng tôi đã giải quyết xong các vấn đề kỹ thuật trước khi khách hàng đến."
  },
  {
    "id": 939,
    "sentence": "She ______ (never / travel) abroad before that life-changing trip.",
    "verb": "never / travel",
    "answer": "had never travelled",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "never",
      "before"
    ],
    "vi": "Cô ấy chưa từng đi nước ngoài trước chuyến đi thay đổi cuộc đời đó."
  },
  {
    "id": 940,
    "sentence": "They ______ (prepare) extensively for the competition before it was cancelled.",
    "verb": "prepare",
    "answer": "had prepared",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Họ đã chuẩn bị rất kỹ cho cuộc thi trước khi nó bị hủy."
  },
  {
    "id": 941,
    "sentence": "I ______ (not understand) the full context until she explained everything.",
    "verb": "not understand",
    "answer": "had not understood / hadn't understood",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "until"
    ],
    "vi": "Tôi đã không hiểu hết bối cảnh cho đến khi cô ấy giải thích mọi thứ."
  },
  {
    "id": 942,
    "sentence": "He ______ (achieve) remarkable success before deciding to take a sabbatical.",
    "verb": "achieve",
    "answer": "had achieved",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Anh ấy đã đạt được thành công đáng kể trước khi quyết định nghỉ phép dài hạn."
  },
  {
    "id": 943,
    "sentence": "We ______ (discuss) potential risks thoroughly before proceeding with the plan.",
    "verb": "discuss",
    "answer": "had discussed",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Chúng tôi đã thảo luận kỹ lưỡng các rủi ro tiềm ẩn trước khi tiến hành kế hoạch."
  },
  {
    "id": 944,
    "sentence": "She ______ (just / return) from her assignment abroad when the crisis hit.",
    "verb": "just / return",
    "answer": "had just returned",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "just",
      "when"
    ],
    "vi": "Cô ấy vừa trở về từ nhiệm vụ ở nước ngoài thì cuộc khủng hoảng xảy ra."
  },
  {
    "id": 945,
    "sentence": "They ______ (not anticipate) such strong resistance from the community.",
    "verb": "not anticipate",
    "answer": "had not anticipated / hadn't anticipated",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [],
    "vi": "Họ đã không lường trước sự phản đối mạnh mẽ đến vậy từ cộng đồng."
  },
  {
    "id": 946,
    "sentence": "I ______ (finish) writing the chapter before the deadline expired.",
    "verb": "finish",
    "answer": "had finished",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Tôi đã viết xong chương trước khi hết hạn."
  },
  {
    "id": 947,
    "sentence": "He ______ (acquire) all the required certifications before applying.",
    "verb": "acquire",
    "answer": "had acquired",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before"
    ],
    "vi": "Anh ấy đã đạt được tất cả các chứng chỉ yêu cầu trước khi nộp hồ sơ."
  },
  {
    "id": 948,
    "sentence": "We ______ (already / inform) the stakeholders when the official statement was released.",
    "verb": "already / inform",
    "answer": "had already informed",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "already",
      "when"
    ],
    "vi": "Chúng tôi đã thông báo cho các bên liên quan rồi thì tuyên bố chính thức được đưa ra."
  },
  {
    "id": 949,
    "sentence": "He ______ (lose) his keys so he couldn't open the door.",
    "verb": "lose",
    "answer": "had lost",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [],
    "vi": "Anh ấy đã làm mất chìa khóa nên không thể mở cửa."
  },
  {
    "id": 950,
    "sentence": "We ______ (already / decide) what to do before the meeting.",
    "verb": "already decide",
    "answer": "had already decided",
    "blanks": 1,
    "tense": "Past Perfect",
    "explanation": "Hành động đã hoàn thành trước một hành động/thời điểm quá khứ khác. Dấu hiệu: before, after, when, by the time + past, already, just, never (trong ngữ cảnh quá khứ)...",
    "signals": [
      "before",
      "already"
    ],
    "vi": "Chúng tôi đã quyết định xong việc cần làm trước cuộc họp."
  },
  {
    "id": 951,
    "sentence": "She ______ (wait) for over an hour when the bus finally came.",
    "verb": "wait",
    "answer": "had been waiting",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "when",
      "for"
    ],
    "vi": "Cô ấy đã đợi hơn một giờ thì xe buýt mới đến."
  },
  {
    "id": 952,
    "sentence": "She ______ (work) at the company for twelve years before she was promoted.",
    "verb": "work",
    "answer": "had been working",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Cô ấy đã làm việc tại công ty mười hai năm trước khi được thăng chức."
  },
  {
    "id": 953,
    "sentence": "They ______ (live) in that city for ten years before they moved.",
    "verb": "live",
    "answer": "had been living",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before",
      "for"
    ],
    "vi": "Họ đã sống ở thành phố đó mười năm trước khi chuyển đi."
  },
  {
    "id": 954,
    "sentence": "He ______ (work) on the report all morning before the meeting started.",
    "verb": "work",
    "answer": "had been working",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before",
      "all morning"
    ],
    "vi": "Anh ấy đã làm báo cáo cả buổi sáng trước khi cuộc họp bắt đầu."
  },
  {
    "id": 955,
    "sentence": "We ______ (drive) for six hours when we decided to take a break.",
    "verb": "drive",
    "answer": "had been driving",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "when",
      "for"
    ],
    "vi": "Chúng tôi đã lái xe sáu giờ thì quyết định nghỉ ngơi."
  },
  {
    "id": 956,
    "sentence": "She ______ (teach) at the school for fifteen years before she retired.",
    "verb": "teach",
    "answer": "had been teaching",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before",
      "for"
    ],
    "vi": "Cô ấy đã dạy ở trường mười lăm năm trước khi nghỉ hưu."
  },
  {
    "id": 957,
    "sentence": "They ______ (negotiate) for months before finally reaching an agreement.",
    "verb": "negotiate",
    "answer": "had been negotiating",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Họ đã đàm phán hàng tháng trước khi cuối cùng đạt được thỏa thuận."
  },
  {
    "id": 958,
    "sentence": "I ______ (wait) for over an hour when the bus eventually arrived.",
    "verb": "wait",
    "answer": "had been waiting",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for over",
      "when"
    ],
    "vi": "Tôi đã đợi hơn một giờ thì xe buýt cuối cùng cũng đến."
  },
  {
    "id": 959,
    "sentence": "He ______ (look) for a new job for months before finding one.",
    "verb": "look",
    "answer": "had been looking",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before",
      "for"
    ],
    "vi": "Anh ấy đã tìm việc mới hàng tháng trước khi tìm được."
  },
  {
    "id": 960,
    "sentence": "He ______ (study) the language intensively for two years before moving abroad.",
    "verb": "study",
    "answer": "had been studying",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Anh ấy đã học ngôn ngữ chuyên sâu hai năm trước khi chuyển ra nước ngoài."
  },
  {
    "id": 961,
    "sentence": "We ______ (try) to solve the problem for weeks before consulting an expert.",
    "verb": "try",
    "answer": "had been trying",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Chúng tôi đã cố giải quyết vấn đề hàng tuần trước khi tham khảo ý kiến chuyên gia."
  },
  {
    "id": 962,
    "sentence": "She ______ (feel) unwell for several days before she decided to see a doctor.",
    "verb": "feel",
    "answer": "had been feeling",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Cô ấy đã cảm thấy không khỏe nhiều ngày trước khi quyết định đi khám."
  },
  {
    "id": 963,
    "sentence": "They ______ (build) the infrastructure for nearly three years when funding was cut.",
    "verb": "build",
    "answer": "had been building",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "when"
    ],
    "vi": "Họ đã xây dựng cơ sở hạ tầng gần ba năm thì nguồn tài trợ bị cắt."
  },
  {
    "id": 964,
    "sentence": "I ______ (read) the novel for a week when I finally finished it.",
    "verb": "read",
    "answer": "had been reading",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "when"
    ],
    "vi": "Tôi đã đọc cuốn tiểu thuyết một tuần thì cuối cùng cũng đọc xong."
  },
  {
    "id": 965,
    "sentence": "He ______ (train) rigorously for the championship before the injury occurred.",
    "verb": "train",
    "answer": "had been training",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Anh ấy đã tập luyện nghiêm ngặt cho giải vô địch trước khi bị chấn thương."
  },
  {
    "id": 966,
    "sentence": "We ______ (discuss) the proposal for hours before reaching a consensus.",
    "verb": "discuss",
    "answer": "had been discussing",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Chúng tôi đã thảo luận đề xuất hàng giờ trước khi đạt được sự đồng thuận."
  },
  {
    "id": 967,
    "sentence": "She ______ (live) in the neighbourhood for a decade before the redevelopment began.",
    "verb": "live",
    "answer": "had been living",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Cô ấy đã sống trong khu phố một thập kỷ trước khi việc tái phát triển bắt đầu."
  },
  {
    "id": 968,
    "sentence": "They ______ (campaign) for equal rights for years before the law was changed.",
    "verb": "campaign",
    "answer": "had been campaigning",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Họ đã vận động cho quyền bình đẳng trong nhiều năm trước khi luật được thay đổi."
  },
  {
    "id": 969,
    "sentence": "I ______ (search) for a suitable apartment for months when I finally found one.",
    "verb": "search",
    "answer": "had been searching",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "when"
    ],
    "vi": "Tôi đã tìm kiếm một căn hộ phù hợp hàng tháng thì cuối cùng cũng tìm được."
  },
  {
    "id": 970,
    "sentence": "He ______ (work) on the manuscript all morning before the meeting interrupted him.",
    "verb": "work",
    "answer": "had been working",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "all morning",
      "before"
    ],
    "vi": "Anh ấy đã làm việc trên bản thảo cả buổi sáng trước khi cuộc họp làm gián đoạn."
  },
  {
    "id": 971,
    "sentence": "We ______ (drive) for six hours when we decided to stop for a break.",
    "verb": "drive",
    "answer": "had been driving",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "when"
    ],
    "vi": "Chúng tôi đã lái xe sáu giờ thì quyết định dừng lại nghỉ."
  },
  {
    "id": 972,
    "sentence": "She ______ (teach) at the university for fifteen years before she retired.",
    "verb": "teach",
    "answer": "had been teaching",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Cô ấy đã dạy tại trường đại học mười lăm năm trước khi nghỉ hưu."
  },
  {
    "id": 973,
    "sentence": "They ______ (investigate) the case thoroughly for months before making an arrest.",
    "verb": "investigate",
    "answer": "had been investigating",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Họ đã điều tra vụ việc kỹ lưỡng hàng tháng trước khi tiến hành bắt giữ."
  },
  {
    "id": 974,
    "sentence": "I ______ (consider) the offer carefully for days before accepting it.",
    "verb": "consider",
    "answer": "had been considering",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Tôi đã cân nhắc kỹ lưỡng đề nghị trong nhiều ngày trước khi chấp nhận."
  },
  {
    "id": 975,
    "sentence": "He ______ (complain) about the conditions for weeks before any action was taken.",
    "verb": "complain",
    "answer": "had been complaining",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Anh ấy đã phàn nàn về điều kiện hàng tuần trước khi có bất kỳ hành động nào."
  },
  {
    "id": 976,
    "sentence": "We ______ (wait) patiently for a response for nearly a fortnight.",
    "verb": "wait",
    "answer": "had been waiting",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for"
    ],
    "vi": "Chúng tôi đã kiên nhẫn chờ phản hồi gần hai tuần."
  },
  {
    "id": 977,
    "sentence": "She ______ (practise) the piece for months before the concert took place.",
    "verb": "practise",
    "answer": "had been practising",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Cô ấy đã luyện tập bản nhạc hàng tháng trước khi buổi hòa nhạc diễn ra."
  },
  {
    "id": 978,
    "sentence": "They ______ (collaborate) on the project for over a year before it was completed.",
    "verb": "collaborate",
    "answer": "had been collaborating",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for over",
      "before"
    ],
    "vi": "Họ đã hợp tác trong dự án hơn một năm trước khi nó được hoàn thành."
  },
  {
    "id": 979,
    "sentence": "I ______ (feel) increasingly frustrated with the lack of progress.",
    "verb": "feel",
    "answer": "had been feeling",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [],
    "vi": "Tôi đã ngày càng cảm thấy thất vọng với sự thiếu tiến bộ."
  },
  {
    "id": 980,
    "sentence": "He ______ (study) the documents intensively before the crucial meeting.",
    "verb": "study",
    "answer": "had been studying",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before"
    ],
    "vi": "Anh ấy đã nghiên cứu các tài liệu chuyên sâu trước cuộc họp quan trọng."
  },
  {
    "id": 981,
    "sentence": "We ______ (try) various approaches for a long time before finding the solution.",
    "verb": "try",
    "answer": "had been trying",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Chúng tôi đã thử nhiều cách tiếp cận trong thời gian dài trước khi tìm ra giải pháp."
  },
  {
    "id": 982,
    "sentence": "She ______ (work) overtime for weeks before the major deadline.",
    "verb": "work",
    "answer": "had been working",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Cô ấy đã làm thêm giờ hàng tuần trước hạn nộp quan trọng."
  },
  {
    "id": 983,
    "sentence": "They ______ (live) in temporary accommodation for months before finding a permanent home.",
    "verb": "live",
    "answer": "had been living",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Họ đã sống trong chỗ ở tạm thời hàng tháng trước khi tìm được nhà ổn định."
  },
  {
    "id": 984,
    "sentence": "I ______ (prepare) for the examination for the entire semester.",
    "verb": "prepare",
    "answer": "had been preparing",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for"
    ],
    "vi": "Tôi đã chuẩn bị cho kỳ thi suốt cả học kỳ."
  },
  {
    "id": 985,
    "sentence": "He ______ (run) his own business for five years before deciding to sell it.",
    "verb": "run",
    "answer": "had been running",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Anh ấy đã điều hành doanh nghiệp riêng năm năm trước khi quyết định bán."
  },
  {
    "id": 986,
    "sentence": "We ______ (observe) the situation carefully for some time before intervening.",
    "verb": "observe",
    "answer": "had been observing",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Chúng tôi đã quan sát tình hình cẩn thận một thời gian trước khi can thiệp."
  },
  {
    "id": 987,
    "sentence": "She ______ (write) the report for three consecutive days before submitting it.",
    "verb": "write",
    "answer": "had been writing",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Cô ấy đã viết báo cáo trong ba ngày liên tiếp trước khi nộp."
  },
  {
    "id": 988,
    "sentence": "They ______ (develop) the software for two years when the first version was released.",
    "verb": "develop",
    "answer": "had been developing",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "when"
    ],
    "vi": "Họ đã phát triển phần mềm hai năm thì phiên bản đầu tiên được phát hành."
  },
  {
    "id": 989,
    "sentence": "I ______ (hope) for a positive outcome for weeks before receiving the news.",
    "verb": "hope",
    "answer": "had been hoping",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Tôi đã hy vọng vào kết quả tích cực hàng tuần trước khi nhận được tin."
  },
  {
    "id": 990,
    "sentence": "He ______ (look) for a better opportunity for a considerable period of time.",
    "verb": "look",
    "answer": "had been looking",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for"
    ],
    "vi": "Anh ấy đã tìm kiếm cơ hội tốt hơn trong một khoảng thời gian đáng kể."
  },
  {
    "id": 991,
    "sentence": "We ______ (discuss) the implications of the policy change for hours.",
    "verb": "discuss",
    "answer": "had been discussing",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for"
    ],
    "vi": "Chúng tôi đã thảo luận các hệ quả của việc thay đổi chính sách hàng giờ."
  },
  {
    "id": 992,
    "sentence": "She ______ (recover) from the operation for several weeks before returning to work.",
    "verb": "recover",
    "answer": "had been recovering",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Cô ấy đã hồi phục sau ca phẫu thuật vài tuần trước khi trở lại làm việc."
  },
  {
    "id": 993,
    "sentence": "They ______ (monitor) the environmental indicators closely for months.",
    "verb": "monitor",
    "answer": "had been monitoring",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for"
    ],
    "vi": "Họ đã theo dõi chặt chẽ các chỉ số môi trường trong nhiều tháng."
  },
  {
    "id": 994,
    "sentence": "I ______ (struggle) with the complex material for days before it finally made sense.",
    "verb": "struggle",
    "answer": "had been struggling",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Tôi đã gặp khó khăn với tài liệu phức tạp nhiều ngày trước khi cuối cùng hiểu ra."
  },
  {
    "id": 995,
    "sentence": "He ______ (save) money diligently for years before purchasing the property.",
    "verb": "save",
    "answer": "had been saving",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "before"
    ],
    "vi": "Anh ấy đã tiết kiệm tiền một cách cần mẫn trong nhiều năm trước khi mua bất động sản."
  },
  {
    "id": 996,
    "sentence": "We ______ (travel) for twelve hours when we finally reached our destination.",
    "verb": "travel",
    "answer": "had been travelling",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "for",
      "when"
    ],
    "vi": "Chúng tôi đã đi mười hai giờ thì cuối cùng cũng đến được đích."
  },
  {
    "id": 997,
    "sentence": "I ______ (feel) unwell for days before I saw a doctor.",
    "verb": "feel",
    "answer": "had been feeling",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before",
      "for"
    ],
    "vi": "Tôi đã cảm thấy không khỏe nhiều ngày trước khi đi khám."
  },
  {
    "id": 998,
    "sentence": "They ______ (play) tennis for two hours when it started to rain.",
    "verb": "play",
    "answer": "had been playing",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "when",
      "for"
    ],
    "vi": "Họ đã chơi tennis hai giờ thì trời bắt đầu mưa."
  },
  {
    "id": 999,
    "sentence": "He ______ (look) for a new job for months before finding one.",
    "verb": "look",
    "answer": "had been looking",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "before",
      "for"
    ],
    "vi": "Anh ấy đã tìm việc mới hàng tháng trước khi tìm được."
  },
  {
    "id": 1000,
    "sentence": "We ______ (wait) for nearly an hour when the train arrived.",
    "verb": "wait",
    "answer": "had been waiting",
    "blanks": 1,
    "tense": "Past Perfect Continuous",
    "explanation": "Hành động đã và đang diễn ra trong khoảng thời gian trước một hành động/thời điểm quá khứ khác. Dấu hiệu: for + duration + when/before + past, by the time + past...",
    "signals": [
      "when",
      "for"
    ],
    "vi": "Chúng tôi đã đợi gần một giờ thì tàu đến."
  },
  {
    "id": 1001,
    "sentence": "I ______ (call) you tomorrow morning.",
    "verb": "call",
    "answer": "will call",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "tomorrow"
    ],
    "vi": "Tôi sẽ gọi cho bạn vào sáng mai."
  },
  {
    "id": 1002,
    "sentence": "She ______ (probably / pass) the exam.",
    "verb": "probably pass",
    "answer": "will probably pass",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Cô ấy có lẽ sẽ vượt qua kỳ thi."
  },
  {
    "id": 1003,
    "sentence": "I think the committee ______ (approve) the proposal at tomorrow's meeting.",
    "verb": "approve",
    "answer": "will approve",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "I think",
      "tomorrow"
    ],
    "vi": "Tôi nghĩ ủy ban sẽ phê duyệt đề xuất tại cuộc họp ngày mai."
  },
  {
    "id": 1004,
    "sentence": "We ______ (help) you with the project if you need.",
    "verb": "help",
    "answer": "will help",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Chúng tôi sẽ giúp bạn với dự án nếu bạn cần."
  },
  {
    "id": 1005,
    "sentence": "He ______ (be) twenty next month.",
    "verb": "be",
    "answer": "will be",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next month"
    ],
    "vi": "Anh ấy sẽ tròn hai mươi tuổi vào tháng tới."
  },
  {
    "id": 1006,
    "sentence": "I think it ______ (rain) later this afternoon.",
    "verb": "rain",
    "answer": "will rain",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Tôi nghĩ chiều nay trời sẽ mưa."
  },
  {
    "id": 1007,
    "sentence": "She ______ (send) the email this afternoon.",
    "verb": "send",
    "answer": "will send",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "this afternoon"
    ],
    "vi": "Cô ấy sẽ gửi email vào chiều nay."
  },
  {
    "id": 1008,
    "sentence": "She ______ (probably / accept) the job offer if the salary is competitive.",
    "verb": "probably / accept",
    "answer": "will probably accept",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "probably"
    ],
    "vi": "Cô ấy có lẽ sẽ chấp nhận lời mời làm việc nếu mức lương cạnh tranh."
  },
  {
    "id": 1009,
    "sentence": "We ______ (decide) later after the discussion.",
    "verb": "decide",
    "answer": "will decide",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Chúng tôi sẽ quyết định sau sau cuộc thảo luận."
  },
  {
    "id": 1010,
    "sentence": "They ______ (not tolerate) any further delays in the delivery schedule.",
    "verb": "not tolerate",
    "answer": "will not tolerate / won't tolerate",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Họ sẽ không dung thứ thêm bất kỳ sự chậm trễ nào trong lịch giao hàng."
  },
  {
    "id": 1011,
    "sentence": "We ______ (support) you throughout the entire application process.",
    "verb": "support",
    "answer": "will support",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Chúng tôi sẽ hỗ trợ bạn trong suốt quá trình nộp hồ sơ."
  },
  {
    "id": 1012,
    "sentence": "He ______ (be) thirty years old next September.",
    "verb": "be",
    "answer": "will be",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next"
    ],
    "vi": "Anh ấy sẽ tròn ba mươi tuổi vào tháng Chín tới."
  },
  {
    "id": 1013,
    "sentence": "I ______ (contact) you as soon as I receive the confirmation.",
    "verb": "contact",
    "answer": "will contact",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "as soon as"
    ],
    "vi": "Tôi sẽ liên lạc với bạn ngay khi nhận được xác nhận."
  },
  {
    "id": 1014,
    "sentence": "The company ______ (announce) its quarterly results next Friday.",
    "verb": "announce",
    "answer": "will announce",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next Friday"
    ],
    "vi": "Công ty sẽ công bố kết quả quý vào thứ Sáu tuần tới."
  },
  {
    "id": 1015,
    "sentence": "She ______ (not forget) to send the revised documents.",
    "verb": "not forget",
    "answer": "will not forget / won't forget",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Cô ấy sẽ không quên gửi các tài liệu đã sửa đổi."
  },
  {
    "id": 1016,
    "sentence": "They ______ (decide) on the venue after consulting all stakeholders.",
    "verb": "decide",
    "answer": "will decide",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "after"
    ],
    "vi": "Họ sẽ quyết định địa điểm sau khi tham vấn tất cả các bên liên quan."
  },
  {
    "id": 1017,
    "sentence": "We ______ (need) additional resources to complete the project on time.",
    "verb": "need",
    "answer": "will need",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Chúng tôi sẽ cần thêm nguồn lực để hoàn thành dự án đúng hạn."
  },
  {
    "id": 1018,
    "sentence": "I ______ (call) you tomorrow morning to discuss the details.",
    "verb": "call",
    "answer": "will call",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "tomorrow morning"
    ],
    "vi": "Tôi sẽ gọi cho bạn vào sáng mai để bàn về chi tiết."
  },
  {
    "id": 1019,
    "sentence": "He ______ (probably / succeed) if he continues to work this diligently.",
    "verb": "probably / succeed",
    "answer": "will probably succeed",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "probably"
    ],
    "vi": "Anh ấy có lẽ sẽ thành công nếu tiếp tục làm việc chăm chỉ như vậy."
  },
  {
    "id": 1020,
    "sentence": "The government ______ (introduce) new regulations in the coming months.",
    "verb": "introduce",
    "answer": "will introduce",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "in the coming months"
    ],
    "vi": "Chính phủ sẽ ban hành các quy định mới trong những tháng tới."
  },
  {
    "id": 1021,
    "sentence": "She ______ (return) the equipment by the end of the week.",
    "verb": "return",
    "answer": "will return",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "by the end of the week"
    ],
    "vi": "Cô ấy sẽ trả thiết bị trước cuối tuần."
  },
  {
    "id": 1022,
    "sentence": "They ______ (not agree) to the terms without further negotiation.",
    "verb": "not agree",
    "answer": "will not agree / won't agree",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Họ sẽ không đồng ý với các điều khoản nếu không có thêm đàm phán."
  },
  {
    "id": 1023,
    "sentence": "We ______ (help) you prepare for the upcoming assessment.",
    "verb": "help",
    "answer": "will help",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Chúng tôi sẽ giúp bạn chuẩn bị cho kỳ đánh giá sắp tới."
  },
  {
    "id": 1024,
    "sentence": "I ______ (send) the final draft once I have reviewed it carefully.",
    "verb": "send",
    "answer": "will send",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "once"
    ],
    "vi": "Tôi sẽ gửi bản thảo cuối cùng sau khi đã xem xét kỹ lưỡng."
  },
  {
    "id": 1025,
    "sentence": "He ______ (be) available for a consultation next Tuesday afternoon.",
    "verb": "be",
    "answer": "will be",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next Tuesday"
    ],
    "vi": "Anh ấy sẽ có thời gian tư vấn vào chiều thứ Ba tuần tới."
  },
  {
    "id": 1026,
    "sentence": "The team ______ (present) their findings at the international conference.",
    "verb": "present",
    "answer": "will present",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Nhóm sẽ trình bày kết quả tại hội nghị quốc tế."
  },
  {
    "id": 1027,
    "sentence": "She ______ (not hesitate) to seek professional advice if necessary.",
    "verb": "not hesitate",
    "answer": "will not hesitate / won't hesitate",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Cô ấy sẽ không ngần ngại tìm kiếm lời khuyên chuyên môn nếu cần."
  },
  {
    "id": 1028,
    "sentence": "They ______ (announce) the winners of the competition next month.",
    "verb": "announce",
    "answer": "will announce",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next month"
    ],
    "vi": "Họ sẽ công bố những người chiến thắng cuộc thi vào tháng tới."
  },
  {
    "id": 1029,
    "sentence": "We ______ (consider) all viable options before making a commitment.",
    "verb": "consider",
    "answer": "will consider",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "before"
    ],
    "vi": "Chúng tôi sẽ xem xét tất cả các lựa chọn khả thi trước khi đưa ra cam kết."
  },
  {
    "id": 1030,
    "sentence": "I ______ (let) you know the outcome as soon as possible.",
    "verb": "let",
    "answer": "will let",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "as soon as"
    ],
    "vi": "Tôi sẽ cho bạn biết kết quả sớm nhất có thể."
  },
  {
    "id": 1031,
    "sentence": "He ______ (probably / recover) fully within a few weeks.",
    "verb": "probably / recover",
    "answer": "will probably recover",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "probably"
    ],
    "vi": "Anh ấy có lẽ sẽ hồi phục hoàn toàn trong vài tuần."
  },
  {
    "id": 1032,
    "sentence": "The organisation ______ (expand) its services to rural communities next year.",
    "verb": "expand",
    "answer": "will expand",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next year"
    ],
    "vi": "Tổ chức sẽ mở rộng dịch vụ đến các cộng đồng nông thôn vào năm tới."
  },
  {
    "id": 1033,
    "sentence": "She ______ (submit) the application before the deadline expires.",
    "verb": "submit",
    "answer": "will submit",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "before"
    ],
    "vi": "Cô ấy sẽ nộp hồ sơ trước khi hết hạn."
  },
  {
    "id": 1034,
    "sentence": "They ______ (not proceed) without obtaining the necessary approvals.",
    "verb": "not proceed",
    "answer": "will not proceed / won't proceed",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Họ sẽ không tiến hành nếu chưa có được các phê duyệt cần thiết."
  },
  {
    "id": 1035,
    "sentence": "We ______ (provide) regular updates throughout the implementation phase.",
    "verb": "provide",
    "answer": "will provide",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Chúng tôi sẽ cung cấp thông tin cập nhật thường xuyên trong giai đoạn triển khai."
  },
  {
    "id": 1036,
    "sentence": "I ______ (attend) the seminar if my schedule permits.",
    "verb": "attend",
    "answer": "will attend",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "if"
    ],
    "vi": "Tôi sẽ tham dự hội thảo nếu lịch trình cho phép."
  },
  {
    "id": 1037,
    "sentence": "He ______ (complete) the required modules by the end of the semester.",
    "verb": "complete",
    "answer": "will complete",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "by the end"
    ],
    "vi": "Anh ấy sẽ hoàn thành các học phần yêu cầu trước cuối học kỳ."
  },
  {
    "id": 1038,
    "sentence": "The board ______ (review) the proposal carefully before voting.",
    "verb": "review",
    "answer": "will review",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "before"
    ],
    "vi": "Hội đồng sẽ xem xét kỹ lưỡng đề xuất trước khi bỏ phiếu."
  },
  {
    "id": 1039,
    "sentence": "She ______ (not ignore) the concerns raised by the local community.",
    "verb": "not ignore",
    "answer": "will not ignore / won't ignore",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Cô ấy sẽ không bỏ qua những lo ngại do cộng đồng địa phương nêu ra."
  },
  {
    "id": 1040,
    "sentence": "They ______ (launch) the pilot programme in selected regions first.",
    "verb": "launch",
    "answer": "will launch",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Họ sẽ khởi động chương trình thí điểm ở một số vùng được chọn trước."
  },
  {
    "id": 1041,
    "sentence": "We ______ (need) to revise our strategy based on the latest data.",
    "verb": "need",
    "answer": "will need",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Chúng tôi sẽ cần điều chỉnh chiến lược dựa trên dữ liệu mới nhất."
  },
  {
    "id": 1042,
    "sentence": "I ______ (forward) the relevant documents to you this afternoon.",
    "verb": "forward",
    "answer": "will forward",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "this afternoon"
    ],
    "vi": "Tôi sẽ chuyển các tài liệu liên quan cho bạn vào chiều nay."
  },
  {
    "id": 1043,
    "sentence": "He ______ (probably / change) his mind after further reflection.",
    "verb": "probably / change",
    "answer": "will probably change",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "probably"
    ],
    "vi": "Anh ấy có lẽ sẽ thay đổi ý định sau khi suy nghĩ kỹ hơn."
  },
  {
    "id": 1044,
    "sentence": "The university ______ (offer) additional scholarships for outstanding students.",
    "verb": "offer",
    "answer": "will offer",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Trường đại học sẽ cung cấp thêm học bổng cho sinh viên xuất sắc."
  },
  {
    "id": 1045,
    "sentence": "She ______ (return) from her overseas assignment next spring.",
    "verb": "return",
    "answer": "will return",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next spring"
    ],
    "vi": "Cô ấy sẽ trở về từ nhiệm vụ ở nước ngoài vào mùa xuân tới."
  },
  {
    "id": 1046,
    "sentence": "They ______ (not compromise) on the fundamental principles of the agreement.",
    "verb": "not compromise",
    "answer": "will not compromise / won't compromise",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Họ sẽ không thỏa hiệp về các nguyên tắc cơ bản của thỏa thuận."
  },
  {
    "id": 1047,
    "sentence": "We ______ (arrange) a follow-up meeting to discuss the remaining issues.",
    "verb": "arrange",
    "answer": "will arrange",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Chúng tôi sẽ sắp xếp một cuộc họp tiếp theo để bàn về các vấn đề còn lại."
  },
  {
    "id": 1048,
    "sentence": "They ______ (announce) the results next week.",
    "verb": "announce",
    "answer": "will announce",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "next week"
    ],
    "vi": "Họ sẽ công bố kết quả vào tuần tới."
  },
  {
    "id": 1049,
    "sentence": "We ______ (decide) later after the discussion.",
    "verb": "decide",
    "answer": "will decide",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [],
    "vi": "Chúng tôi sẽ quyết định sau sau cuộc thảo luận."
  },
  {
    "id": 1050,
    "sentence": "He ______ (return) the book tomorrow.",
    "verb": "return",
    "answer": "will return",
    "blanks": 1,
    "tense": "Future Simple",
    "explanation": "Hành động sẽ xảy ra trong tương lai (quyết định tức thì, dự đoán, lời hứa, ý kiến). Dấu hiệu: tomorrow, next..., soon, in the future, I think, probably...",
    "signals": [
      "tomorrow"
    ],
    "vi": "Anh ấy sẽ trả sách vào ngày mai."
  },
  {
    "id": 1051,
    "sentence": "This time tomorrow I ______ (fly) to Singapore for the conference.",
    "verb": "fly",
    "answer": "will be flying",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "This time tomorrow"
    ],
    "vi": "Giờ này ngày mai tôi sẽ đang bay đến Singapore để dự hội nghị."
  },
  {
    "id": 1052,
    "sentence": "She ______ (work) on the final report throughout next week.",
    "verb": "work",
    "answer": "will be working",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "throughout next week"
    ],
    "vi": "Cô ấy sẽ làm việc trên báo cáo cuối cùng suốt tuần tới."
  },
  {
    "id": 1053,
    "sentence": "They ______ (celebrate) their tenth wedding anniversary this time next month.",
    "verb": "celebrate",
    "answer": "will be celebrating",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "this time next month"
    ],
    "vi": "Họ sẽ đang tổ chức kỷ niệm mười năm ngày cưới vào giờ này tháng tới."
  },
  {
    "id": 1054,
    "sentence": "We ______ (have) dinner at 8 p.m. tomorrow.",
    "verb": "have",
    "answer": "will be having",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "tomorrow"
    ],
    "vi": "Chúng tôi sẽ đang ăn tối lúc 8 giờ tối ngày mai."
  },
  {
    "id": 1055,
    "sentence": "He ______ (wait) for us at the station at 6 a.m.",
    "verb": "wait",
    "answer": "will be waiting",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "at 6 a.m."
    ],
    "vi": "Anh ấy sẽ đang đợi chúng tôi ở nhà ga lúc 6 giờ sáng."
  },
  {
    "id": 1056,
    "sentence": "I ______ (study) at midnight. Don't call me then.",
    "verb": "study",
    "answer": "will be studying",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "Tôi sẽ đang học lúc nửa đêm. Đừng gọi tôi lúc đó."
  },
  {
    "id": 1057,
    "sentence": "She ______ (teach) a class at that time tomorrow.",
    "verb": "teach",
    "answer": "will be teaching",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "tomorrow"
    ],
    "vi": "Cô ấy sẽ đang dạy một lớp vào giờ đó ngày mai."
  },
  {
    "id": 1058,
    "sentence": "They ______ (travel) around Europe next summer.",
    "verb": "travel",
    "answer": "will be travelling",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next summer"
    ],
    "vi": "Họ sẽ đang du lịch châu Âu vào mùa hè tới."
  },
  {
    "id": 1059,
    "sentence": "We ______ (stay) at a hotel near the beach next week.",
    "verb": "stay",
    "answer": "will be staying",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next week"
    ],
    "vi": "Chúng tôi sẽ ở khách sạn gần biển tuần tới."
  },
  {
    "id": 1060,
    "sentence": "He ______ (drive) to the airport at 6 a.m. tomorrow.",
    "verb": "drive",
    "answer": "will be driving",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "tomorrow"
    ],
    "vi": "Anh ấy sẽ đang lái xe đến sân bay lúc 6 giờ sáng ngày mai."
  },
  {
    "id": 1061,
    "sentence": "We ______ (have) a strategy meeting at 10 a.m. tomorrow morning.",
    "verb": "have",
    "answer": "will be having",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "at 10 a.m. tomorrow"
    ],
    "vi": "Chúng tôi sẽ đang có cuộc họp chiến lược lúc 10 giờ sáng ngày mai."
  },
  {
    "id": 1062,
    "sentence": "He ______ (wait) for us at the main entrance at 7 p.m. sharp.",
    "verb": "wait",
    "answer": "will be waiting",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "at 7 p.m."
    ],
    "vi": "Anh ấy sẽ đang đợi chúng tôi ở lối vào chính lúc đúng 7 giờ tối."
  },
  {
    "id": 1063,
    "sentence": "I ______ (study) for my final exams all weekend, so please do not call.",
    "verb": "study",
    "answer": "will be studying",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "all weekend"
    ],
    "vi": "Tôi sẽ học cho kỳ thi cuối kỳ suốt cuối tuần, nên xin đừng gọi."
  },
  {
    "id": 1064,
    "sentence": "She ______ (teach) a postgraduate seminar at that time tomorrow.",
    "verb": "teach",
    "answer": "will be teaching",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "at that time tomorrow"
    ],
    "vi": "Cô ấy sẽ đang dạy một seminar sau đại học vào giờ đó ngày mai."
  },
  {
    "id": 1065,
    "sentence": "They ______ (travel) across Europe for most of next summer.",
    "verb": "travel",
    "answer": "will be travelling",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next summer"
    ],
    "vi": "Họ sẽ đang du lịch khắp châu Âu trong phần lớn mùa hè tới."
  },
  {
    "id": 1066,
    "sentence": "We ______ (stay) at a boutique hotel near the conference venue next week.",
    "verb": "stay",
    "answer": "will be staying",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next week"
    ],
    "vi": "Chúng tôi sẽ ở một khách sạn boutique gần địa điểm hội nghị tuần tới."
  },
  {
    "id": 1067,
    "sentence": "He ______ (drive) to the airport at 5 a.m. tomorrow morning.",
    "verb": "drive",
    "answer": "will be driving",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "at 5 a.m. tomorrow"
    ],
    "vi": "Anh ấy sẽ đang lái xe đến sân bay lúc 5 giờ sáng ngày mai."
  },
  {
    "id": 1068,
    "sentence": "I ______ (not sleep) at midnight tomorrow; I will still be preparing the presentation.",
    "verb": "not sleep",
    "answer": "will not be sleeping / won't be sleeping",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "at midnight",
      "tomorrow"
    ],
    "vi": "Tôi sẽ không ngủ lúc nửa đêm ngày mai; tôi vẫn sẽ đang chuẩn bị bài thuyết trình."
  },
  {
    "id": 1069,
    "sentence": "She ______ (attend) a series of workshops throughout the coming month.",
    "verb": "attend",
    "answer": "will be attending",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "throughout the coming month"
    ],
    "vi": "Cô ấy sẽ tham dự một loạt hội thảo suốt tháng tới."
  },
  {
    "id": 1070,
    "sentence": "They ______ (discuss) the merger details during the board meeting tomorrow.",
    "verb": "discuss",
    "answer": "will be discussing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "tomorrow"
    ],
    "vi": "Họ sẽ đang thảo luận chi tiết sáp nhập trong cuộc họp hội đồng ngày mai."
  },
  {
    "id": 1071,
    "sentence": "We ______ (monitor) the situation closely over the next few days.",
    "verb": "monitor",
    "answer": "will be monitoring",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "over the next few days"
    ],
    "vi": "Chúng tôi sẽ theo dõi tình hình chặt chẽ trong vài ngày tới."
  },
  {
    "id": 1072,
    "sentence": "He ______ (present) his research findings at the symposium next Thursday.",
    "verb": "present",
    "answer": "will be presenting",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next Thursday"
    ],
    "vi": "Anh ấy sẽ đang trình bày kết quả nghiên cứu tại hội thảo vào thứ Năm tuần tới."
  },
  {
    "id": 1073,
    "sentence": "I ______ (work) from home next Friday, so I will be available online.",
    "verb": "work",
    "answer": "will be working",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next Friday"
    ],
    "vi": "Tôi sẽ làm việc từ nhà vào thứ Sáu tuần tới, nên tôi sẽ có mặt trực tuyến."
  },
  {
    "id": 1074,
    "sentence": "She ______ (not attend) the evening reception tomorrow; she will be travelling.",
    "verb": "not attend",
    "answer": "will not be attending / won't be attending",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "tomorrow"
    ],
    "vi": "Cô ấy sẽ không tham dự buổi tiếp đón tối mai; cô ấy sẽ đang di chuyển."
  },
  {
    "id": 1075,
    "sentence": "They ______ (conduct) field interviews throughout the research period.",
    "verb": "conduct",
    "answer": "will be conducting",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "throughout"
    ],
    "vi": "Họ sẽ tiến hành phỏng vấn thực địa suốt thời gian nghiên cứu."
  },
  {
    "id": 1076,
    "sentence": "We ______ (review) all the applications this time next week.",
    "verb": "review",
    "answer": "will be reviewing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "this time next week"
    ],
    "vi": "Chúng tôi sẽ đang xem xét tất cả các hồ sơ vào giờ này tuần tới."
  },
  {
    "id": 1077,
    "sentence": "He ______ (prepare) for the professional examination over the coming months.",
    "verb": "prepare",
    "answer": "will be preparing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "over the coming months"
    ],
    "vi": "Anh ấy sẽ chuẩn bị cho kỳ thi chuyên môn trong những tháng tới."
  },
  {
    "id": 1078,
    "sentence": "I ______ (meet) with the clients at 2 p.m. tomorrow afternoon.",
    "verb": "meet",
    "answer": "will be meeting",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "at 2 p.m. tomorrow"
    ],
    "vi": "Tôi sẽ đang gặp khách hàng lúc 2 giờ chiều ngày mai."
  },
  {
    "id": 1079,
    "sentence": "She ______ (write) her doctoral thesis for most of next year.",
    "verb": "write",
    "answer": "will be writing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next year"
    ],
    "vi": "Cô ấy sẽ viết luận án tiến sĩ trong phần lớn năm tới."
  },
  {
    "id": 1080,
    "sentence": "We ______ (host) an international delegation next Wednesday morning.",
    "verb": "host",
    "answer": "will be hosting",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next Wednesday"
    ],
    "vi": "Chúng tôi sẽ đang tiếp đón một đoàn đại biểu quốc tế vào sáng thứ Tư tuần tới."
  },
  {
    "id": 1081,
    "sentence": "He ______ (run) a series of training sessions throughout the autumn.",
    "verb": "run",
    "answer": "will be running",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "throughout the autumn"
    ],
    "vi": "Anh ấy sẽ tổ chức một loạt buổi đào tạo suốt mùa thu."
  },
  {
    "id": 1082,
    "sentence": "I ______ (check) my emails regularly while I am away on holiday.",
    "verb": "check",
    "answer": "will be checking",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "while"
    ],
    "vi": "Tôi sẽ kiểm tra email thường xuyên trong lúc đi nghỉ."
  },
  {
    "id": 1083,
    "sentence": "She ______ (wear) formal attire at the award ceremony next Saturday.",
    "verb": "wear",
    "answer": "will be wearing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next Saturday"
    ],
    "vi": "Cô ấy sẽ mặc trang phục trang trọng tại lễ trao giải thứ Bảy tuần tới."
  },
  {
    "id": 1084,
    "sentence": "They ______ (analyse) the collected data for the next fortnight.",
    "verb": "analyse",
    "answer": "will be analysing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "for the next"
    ],
    "vi": "Họ sẽ phân tích dữ liệu đã thu thập trong hai tuần tới."
  },
  {
    "id": 1085,
    "sentence": "We ______ (stay) in a serviced apartment during our temporary assignment.",
    "verb": "stay",
    "answer": "will be staying",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "Chúng tôi sẽ ở căn hộ dịch vụ trong thời gian nhận nhiệm vụ tạm thời."
  },
  {
    "id": 1086,
    "sentence": "He ______ (commute) between the two offices for the next six months.",
    "verb": "commute",
    "answer": "will be commuting",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "for the next"
    ],
    "vi": "Anh ấy sẽ đi lại giữa hai văn phòng trong sáu tháng tới."
  },
  {
    "id": 1087,
    "sentence": "I ______ (not use) the shared account while the system is being upgraded.",
    "verb": "not use",
    "answer": "will not be using / won't be using",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "while"
    ],
    "vi": "Tôi sẽ không sử dụng tài khoản chung trong lúc hệ thống đang được nâng cấp."
  },
  {
    "id": 1088,
    "sentence": "She ______ (participate) in a leadership programme this time next year.",
    "verb": "participate",
    "answer": "will be participating",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "this time next year"
    ],
    "vi": "Cô ấy sẽ đang tham gia một chương trình lãnh đạo vào giờ này năm sau."
  },
  {
    "id": 1089,
    "sentence": "They ______ (build) the new research facility throughout the next two years.",
    "verb": "build",
    "answer": "will be building",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "throughout the next"
    ],
    "vi": "Họ sẽ xây dựng cơ sở nghiên cứu mới suốt hai năm tới."
  },
  {
    "id": 1090,
    "sentence": "We ______ (discuss) the long-term strategy during the annual retreat.",
    "verb": "discuss",
    "answer": "will be discussing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "Chúng tôi sẽ thảo luận chiến lược dài hạn trong kỳ nghỉ thường niên."
  },
  {
    "id": 1091,
    "sentence": "He ______ (supervise) the junior team members for the remainder of the project.",
    "verb": "supervise",
    "answer": "will be supervising",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [],
    "vi": "Anh ấy sẽ giám sát các thành viên nhóm cấp dưới trong phần còn lại của dự án."
  },
  {
    "id": 1092,
    "sentence": "I ______ (prepare) the quarterly report all day tomorrow.",
    "verb": "prepare",
    "answer": "will be preparing",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "all day tomorrow"
    ],
    "vi": "Tôi sẽ chuẩn bị báo cáo quý suốt ngày mai."
  },
  {
    "id": 1093,
    "sentence": "At this time tomorrow, the delegation ______ (visit) the new factory in Binh Duong.",
    "verb": "visit",
    "answer": "will be visiting",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "at this time tomorrow"
    ],
    "vi": "Vào giờ này ngày mai, đoàn đại biểu sẽ đang tham quan nhà máy mới ở Bình Dương."
  },
  {
    "id": 1094,
    "sentence": "They ______ (explore) potential partnership opportunities next quarter.",
    "verb": "explore",
    "answer": "will be exploring",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next quarter"
    ],
    "vi": "Họ sẽ khám phá các cơ hội hợp tác tiềm năng vào quý tới."
  },
  {
    "id": 1095,
    "sentence": "We ______ (monitor) the pilot programme closely over the next six months.",
    "verb": "monitor",
    "answer": "will be monitoring",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "over the next"
    ],
    "vi": "Chúng tôi sẽ theo dõi chặt chẽ chương trình thí điểm trong sáu tháng tới."
  },
  {
    "id": 1096,
    "sentence": "He ______ (deliver) a keynote speech at the summit this time next week.",
    "verb": "deliver",
    "answer": "will be delivering",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "this time next week"
    ],
    "vi": "Anh ấy sẽ đang phát biểu chính tại hội nghị thượng đỉnh vào giờ này tuần tới."
  },
  {
    "id": 1097,
    "sentence": "She ______ (teach) a class at that time tomorrow.",
    "verb": "teach",
    "answer": "will be teaching",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "tomorrow"
    ],
    "vi": "Cô ấy sẽ đang dạy một lớp vào giờ đó ngày mai."
  },
  {
    "id": 1098,
    "sentence": "They ______ (travel) around Europe next summer.",
    "verb": "travel",
    "answer": "will be travelling",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next summer"
    ],
    "vi": "Họ sẽ đang du lịch châu Âu vào mùa hè tới."
  },
  {
    "id": 1099,
    "sentence": "We ______ (stay) at a hotel near the beach next week.",
    "verb": "stay",
    "answer": "will be staying",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "next week"
    ],
    "vi": "Chúng tôi sẽ ở khách sạn gần biển tuần tới."
  },
  {
    "id": 1100,
    "sentence": "He ______ (drive) to the airport at 6 a.m. tomorrow.",
    "verb": "drive",
    "answer": "will be driving",
    "blanks": 1,
    "tense": "Future Continuous",
    "explanation": "Hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai. Dấu hiệu: at this time tomorrow, this time next..., at 6 a.m. tomorrow, throughout next year, while...",
    "signals": [
      "tomorrow"
    ],
    "vi": "Anh ấy sẽ đang lái xe đến sân bay lúc 6 giờ sáng ngày mai."
  },
  {
    "id": 1101,
    "sentence": "She ______ (finish) the comprehensive report by Friday afternoon.",
    "verb": "finish",
    "answer": "will have finished",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by Friday"
    ],
    "vi": "Cô ấy sẽ hoàn thành báo cáo toàn diện trước chiều thứ Sáu."
  },
  {
    "id": 1102,
    "sentence": "I ______ (graduate) by this time next year.",
    "verb": "graduate",
    "answer": "will have graduated",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by this time next year"
    ],
    "vi": "Tôi sẽ tốt nghiệp vào giờ này năm sau."
  },
  {
    "id": 1103,
    "sentence": "I ______ (graduate) from the master's programme by this time next year.",
    "verb": "graduate",
    "answer": "will have graduated",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by this time next year"
    ],
    "vi": "Tôi sẽ tốt nghiệp chương trình thạc sĩ vào giờ này năm sau."
  },
  {
    "id": 1104,
    "sentence": "They ______ (move) into their newly renovated apartment by Christmas.",
    "verb": "move",
    "answer": "will have moved",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by Christmas"
    ],
    "vi": "Họ sẽ chuyển vào căn hộ mới cải tạo trước Giáng sinh."
  },
  {
    "id": 1105,
    "sentence": "We ______ (complete) the infrastructure upgrade by next spring.",
    "verb": "complete",
    "answer": "will have completed",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by next spring"
    ],
    "vi": "Chúng tôi sẽ hoàn tất việc nâng cấp cơ sở hạ tầng trước mùa xuân tới."
  },
  {
    "id": 1106,
    "sentence": "He ______ (retire) from full-time work by the time he turns sixty-five.",
    "verb": "retire",
    "answer": "will have retired",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the time"
    ],
    "vi": "Anh ấy sẽ nghỉ hưu khỏi công việc toàn thời gian trước khi bước sang tuổi sáu mươi lăm."
  },
  {
    "id": 1107,
    "sentence": "She ______ (publish) her third book by the age of forty.",
    "verb": "publish",
    "answer": "will have published",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the age of"
    ],
    "vi": "Cô ấy sẽ xuất bản cuốn sách thứ ba trước khi bốn mươi tuổi."
  },
  {
    "id": 1108,
    "sentence": "I ______ (read) all the required literature by the end of the semester.",
    "verb": "read",
    "answer": "will have read",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the end of the semester"
    ],
    "vi": "Tôi sẽ đọc hết tất cả tài liệu bắt buộc trước cuối học kỳ."
  },
  {
    "id": 1109,
    "sentence": "They ______ (build) the new community centre by 2028.",
    "verb": "build",
    "answer": "will have built",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by 2028"
    ],
    "vi": "Họ sẽ xây xong trung tâm cộng đồng mới trước năm 2028."
  },
  {
    "id": 1110,
    "sentence": "He ______ (save) enough money to buy a house by next year.",
    "verb": "save",
    "answer": "will have saved",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by next year"
    ],
    "vi": "Anh ấy sẽ tiết kiệm đủ tiền mua nhà trước năm sau."
  },
  {
    "id": 1111,
    "sentence": "We ______ (know) each other for fifteen years by next summer.",
    "verb": "know",
    "answer": "will have known",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by next summer"
    ],
    "vi": "Chúng tôi sẽ biết nhau được mười lăm năm vào mùa hè tới."
  },
  {
    "id": 1112,
    "sentence": "He ______ (save) enough money for a substantial deposit by next year.",
    "verb": "save",
    "answer": "will have saved",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by next year"
    ],
    "vi": "Anh ấy sẽ tiết kiệm đủ tiền cho khoản đặt cọc đáng kể trước năm sau."
  },
  {
    "id": 1113,
    "sentence": "She ______ (acquire) all the necessary certifications by the time she applies.",
    "verb": "acquire",
    "answer": "will have acquired",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the time"
    ],
    "vi": "Cô ấy sẽ đạt được tất cả các chứng chỉ cần thiết trước khi nộp hồ sơ."
  },
  {
    "id": 1114,
    "sentence": "I ______ (submit) the final version of the thesis by the deadline.",
    "verb": "submit",
    "answer": "will have submitted",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the deadline"
    ],
    "vi": "Tôi sẽ nộp phiên bản cuối cùng của luận văn trước hạn."
  },
  {
    "id": 1115,
    "sentence": "They ______ (not decide) on the final shortlist by then.",
    "verb": "not decide",
    "answer": "will not have decided / won't have decided",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by then"
    ],
    "vi": "Họ sẽ chưa quyết định danh sách rút gọn cuối cùng vào lúc đó."
  },
  {
    "id": 1116,
    "sentence": "We ______ (achieve) our sustainability targets by the end of the decade.",
    "verb": "achieve",
    "answer": "will have achieved",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the end of the decade"
    ],
    "vi": "Chúng tôi sẽ đạt được các mục tiêu bền vững trước cuối thập kỷ."
  },
  {
    "id": 1117,
    "sentence": "He ______ (complete) the required professional development hours by June.",
    "verb": "complete",
    "answer": "will have completed",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by June"
    ],
    "vi": "Anh ấy sẽ hoàn thành số giờ phát triển chuyên môn yêu cầu trước tháng Sáu."
  },
  {
    "id": 1118,
    "sentence": "She ______ (live) in this city for a decade by the time she relocates.",
    "verb": "live",
    "answer": "will have lived",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the time"
    ],
    "vi": "Cô ấy sẽ sống ở thành phố này được một thập kỷ trước khi chuyển đi."
  },
  {
    "id": 1119,
    "sentence": "I ______ (not finish) analysing the data by tomorrow morning.",
    "verb": "not finish",
    "answer": "will not have finished / won't have finished",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by tomorrow"
    ],
    "vi": "Tôi sẽ chưa phân tích xong dữ liệu trước sáng mai."
  },
  {
    "id": 1120,
    "sentence": "They ______ (launch) the new platform by the third quarter of next year.",
    "verb": "launch",
    "answer": "will have launched",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the third quarter"
    ],
    "vi": "Họ sẽ ra mắt nền tảng mới trước quý ba năm sau."
  },
  {
    "id": 1121,
    "sentence": "We ______ (review) all the submitted applications by next Monday.",
    "verb": "review",
    "answer": "will have reviewed",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by next Monday"
    ],
    "vi": "Chúng tôi sẽ xem xét tất cả các hồ sơ đã nộp trước thứ Hai tuần tới."
  },
  {
    "id": 1122,
    "sentence": "He ______ (gain) substantial international experience by the age of thirty.",
    "verb": "gain",
    "answer": "will have gained",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the age of"
    ],
    "vi": "Anh ấy sẽ tích lũy được kinh nghiệm quốc tế đáng kể trước khi ba mươi tuổi."
  },
  {
    "id": 1123,
    "sentence": "She ______ (master) the advanced techniques by the end of the training course.",
    "verb": "master",
    "answer": "will have mastered",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the end"
    ],
    "vi": "Cô ấy sẽ thành thạo các kỹ thuật nâng cao trước khi kết thúc khóa đào tạo."
  },
  {
    "id": 1124,
    "sentence": "I ______ (contact) all the relevant stakeholders by the end of the week.",
    "verb": "contact",
    "answer": "will have contacted",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the end of the week"
    ],
    "vi": "Tôi sẽ liên lạc với tất cả các bên liên quan trước cuối tuần."
  },
  {
    "id": 1125,
    "sentence": "They ______ (resolve) the outstanding issues by the time the auditors arrive.",
    "verb": "resolve",
    "answer": "will have resolved",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the time"
    ],
    "vi": "Họ sẽ giải quyết các vấn đề còn tồn đọng trước khi các kiểm toán viên đến."
  },
  {
    "id": 1126,
    "sentence": "We ______ (implement) the new system across all departments by next quarter.",
    "verb": "implement",
    "answer": "will have implemented",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by next quarter"
    ],
    "vi": "Chúng tôi sẽ triển khai hệ thống mới trên tất cả các phòng ban trước quý tới."
  },
  {
    "id": 1127,
    "sentence": "He ______ (not complete) the entire curriculum by the end of the academic year.",
    "verb": "not complete",
    "answer": "will not have completed / won't have completed",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the end"
    ],
    "vi": "Anh ấy sẽ chưa hoàn thành toàn bộ chương trình học trước cuối năm học."
  },
  {
    "id": 1128,
    "sentence": "She ______ (write) five peer-reviewed articles by the time she finishes her PhD.",
    "verb": "write",
    "answer": "will have written",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the time"
    ],
    "vi": "Cô ấy sẽ viết được năm bài báo được phản biện trước khi hoàn thành tiến sĩ."
  },
  {
    "id": 1129,
    "sentence": "I ______ (visit) all the major museums in the city by the end of my stay.",
    "verb": "visit",
    "answer": "will have visited",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the end"
    ],
    "vi": "Tôi sẽ đến thăm tất cả các bảo tàng chính trong thành phố trước khi kết thúc kỳ lưu trú."
  },
  {
    "id": 1130,
    "sentence": "They ______ (establish) a strong presence in the regional market by 2030.",
    "verb": "establish",
    "answer": "will have established",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by 2030"
    ],
    "vi": "Họ sẽ thiết lập sự hiện diện vững chắc trên thị trường khu vực trước năm 2030."
  },
  {
    "id": 1131,
    "sentence": "We ______ (finalise) the partnership agreement by the end of this month.",
    "verb": "finalise",
    "answer": "will have finalised",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the end of this month"
    ],
    "vi": "Chúng tôi sẽ hoàn tất thỏa thuận đối tác trước cuối tháng này."
  },
  {
    "id": 1132,
    "sentence": "He ______ (overcome) the language barrier by the time he starts the new role.",
    "verb": "overcome",
    "answer": "will have overcome",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the time"
    ],
    "vi": "Anh ấy sẽ vượt qua rào cản ngôn ngữ trước khi bắt đầu vai trò mới."
  },
  {
    "id": 1133,
    "sentence": "She ______ (acquire) the necessary skills through continuous professional development by next year.",
    "verb": "acquire",
    "answer": "will have acquired",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by next year"
    ],
    "vi": "Cô ấy sẽ đạt được các kỹ năng cần thiết thông qua phát triển chuyên môn liên tục trước năm sau."
  },
  {
    "id": 1134,
    "sentence": "I ______ (not receive) the full set of documents by then.",
    "verb": "not receive",
    "answer": "will not have received / won't have received",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by then"
    ],
    "vi": "Tôi sẽ chưa nhận được đầy đủ bộ tài liệu vào lúc đó."
  },
  {
    "id": 1135,
    "sentence": "They ______ (complete) the environmental impact assessment by next autumn.",
    "verb": "complete",
    "answer": "will have completed",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by next autumn"
    ],
    "vi": "Họ sẽ hoàn thành đánh giá tác động môi trường trước mùa thu tới."
  },
  {
    "id": 1136,
    "sentence": "We ______ (achieve) carbon neutrality in our operations by 2035.",
    "verb": "achieve",
    "answer": "will have achieved",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by 2035"
    ],
    "vi": "Chúng tôi sẽ đạt được trung hòa carbon trong hoạt động trước năm 2035."
  },
  {
    "id": 1137,
    "sentence": "He ______ (build) a comprehensive portfolio of successful projects by then.",
    "verb": "build",
    "answer": "will have built",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by then"
    ],
    "vi": "Anh ấy sẽ xây dựng được một danh mục dự án thành công toàn diện vào lúc đó."
  },
  {
    "id": 1138,
    "sentence": "She ______ (not decide) whether to accept the overseas posting by next week.",
    "verb": "not decide",
    "answer": "will not have decided / won't have decided",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by next week"
    ],
    "vi": "Cô ấy sẽ chưa quyết định có nhận nhiệm vụ ở nước ngoài hay không trước tuần tới."
  },
  {
    "id": 1139,
    "sentence": "I ______ (finish) reviewing all the candidate applications by Thursday.",
    "verb": "finish",
    "answer": "will have finished",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by Thursday"
    ],
    "vi": "Tôi sẽ hoàn thành việc xem xét tất cả hồ sơ ứng viên trước thứ Năm."
  },
  {
    "id": 1140,
    "sentence": "They ______ (launch) the awareness campaign in all target regions by June.",
    "verb": "launch",
    "answer": "will have launched",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by June"
    ],
    "vi": "Họ sẽ khởi động chiến dịch nâng cao nhận thức tại tất cả các vùng mục tiêu trước tháng Sáu."
  },
  {
    "id": 1141,
    "sentence": "We ______ (see) significant improvements in efficiency by the end of the year.",
    "verb": "see",
    "answer": "will have seen",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the end of the year"
    ],
    "vi": "Chúng tôi sẽ chứng kiến những cải thiện đáng kể về hiệu quả trước cuối năm."
  },
  {
    "id": 1142,
    "sentence": "He ______ (complete) his professional certification by the time the new regulations take effect.",
    "verb": "complete",
    "answer": "will have completed",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the time"
    ],
    "vi": "Anh ấy sẽ hoàn thành chứng chỉ nghề nghiệp trước khi các quy định mới có hiệu lực."
  },
  {
    "id": 1143,
    "sentence": "They ______ (move) to their new house by Christmas.",
    "verb": "move",
    "answer": "will have moved",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by Christmas"
    ],
    "vi": "Họ sẽ chuyển đến nhà mới trước Giáng sinh."
  },
  {
    "id": 1144,
    "sentence": "We ______ (complete) the renovation by next spring.",
    "verb": "complete",
    "answer": "will have completed",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by next spring"
    ],
    "vi": "Chúng tôi sẽ hoàn tất việc sửa sang trước mùa xuân tới."
  },
  {
    "id": 1145,
    "sentence": "He ______ (retire) by the time he is sixty.",
    "verb": "retire",
    "answer": "will have retired",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the time"
    ],
    "vi": "Anh ấy sẽ nghỉ hưu trước khi bước sang tuổi sáu mươi."
  },
  {
    "id": 1146,
    "sentence": "She ______ (write) five books by the age of forty.",
    "verb": "write",
    "answer": "will have written",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the age of"
    ],
    "vi": "Cô ấy sẽ viết được năm cuốn sách trước khi bốn mươi tuổi."
  },
  {
    "id": 1147,
    "sentence": "I ______ (read) all the books on the list by the end of the year.",
    "verb": "read",
    "answer": "will have read",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by the end of the year"
    ],
    "vi": "Tôi sẽ đọc hết tất cả sách trong danh sách trước cuối năm."
  },
  {
    "id": 1148,
    "sentence": "They ______ (build) the new hospital by 2028.",
    "verb": "build",
    "answer": "will have built",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by 2028"
    ],
    "vi": "Họ sẽ xây xong bệnh viện mới trước năm 2028."
  },
  {
    "id": 1149,
    "sentence": "We ______ (know) each other for a decade by next month.",
    "verb": "know",
    "answer": "will have known",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by next month"
    ],
    "vi": "Chúng tôi sẽ biết nhau được một thập kỷ vào tháng tới."
  },
  {
    "id": 1150,
    "sentence": "He ______ (save) enough money to buy a house by next year.",
    "verb": "save",
    "answer": "will have saved",
    "blanks": 1,
    "tense": "Future Perfect",
    "explanation": "Hành động sẽ hoàn thành trước một thời điểm trong tương lai. Dấu hiệu: by + time future, by the time, before + future...",
    "signals": [
      "by next year"
    ],
    "vi": "Anh ấy sẽ tiết kiệm đủ tiền mua nhà trước năm sau."
  },
  {
    "id": 1151,
    "sentence": "By next month I ______ (work) at this organisation for five years.",
    "verb": "work",
    "answer": "will have been working",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "By next month",
      "for"
    ],
    "vi": "Vào tháng tới tôi sẽ đã làm việc tại tổ chức này được năm năm."
  },
  {
    "id": 1152,
    "sentence": "She ______ (study) environmental science for a decade by the time she graduates.",
    "verb": "study",
    "answer": "will have been studying",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time",
      "for"
    ],
    "vi": "Cô ấy sẽ đã học khoa học môi trường mười năm tính đến lúc tốt nghiệp."
  },
  {
    "id": 1153,
    "sentence": "They ______ (live) in this neighbourhood for twenty years by 2030.",
    "verb": "live",
    "answer": "will have been living",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by 2030",
      "for"
    ],
    "vi": "Họ sẽ đã sống ở khu phố này hai mươi năm vào năm 2030."
  },
  {
    "id": 1154,
    "sentence": "He ______ (drive) for eight hours by the time he reaches the destination.",
    "verb": "drive",
    "answer": "will have been driving",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time",
      "for"
    ],
    "vi": "Anh ấy sẽ đã lái xe tám giờ tính đến lúc đến đích."
  },
  {
    "id": 1155,
    "sentence": "We ______ (wait) for the results for weeks by then.",
    "verb": "wait",
    "answer": "will have been waiting",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by then",
      "for"
    ],
    "vi": "Chúng tôi sẽ đã đợi kết quả hàng tuần vào lúc đó."
  },
  {
    "id": 1156,
    "sentence": "We ______ (wait) for the official results for weeks by then.",
    "verb": "wait",
    "answer": "will have been waiting",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by then",
      "for"
    ],
    "vi": "Chúng tôi sẽ đã đợi kết quả chính thức hàng tuần vào lúc đó."
  },
  {
    "id": 1157,
    "sentence": "I ______ (teach) at this institution for fifteen years by next June.",
    "verb": "teach",
    "answer": "will have been teaching",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by next June",
      "for"
    ],
    "vi": "Tôi sẽ đã dạy tại cơ sở này mười lăm năm vào tháng Sáu tới."
  },
  {
    "id": 1158,
    "sentence": "She ______ (practise) the instrument for three hours by 6 p.m.",
    "verb": "practise",
    "answer": "will have been practising",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by 6 p.m.",
      "for"
    ],
    "vi": "Cô ấy sẽ đã luyện nhạc cụ ba giờ tính đến 6 giờ chiều."
  },
  {
    "id": 1159,
    "sentence": "They ______ (build) the bridge for two years by the scheduled completion date.",
    "verb": "build",
    "answer": "will have been building",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the scheduled",
      "for"
    ],
    "vi": "Họ sẽ đã xây cầu hai năm tính đến ngày hoàn thành dự kiến."
  },
  {
    "id": 1160,
    "sentence": "We ______ (travel) for twelve hours by the time we arrive at the hotel.",
    "verb": "travel",
    "answer": "will have been travelling",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time",
      "for"
    ],
    "vi": "Chúng tôi sẽ đã đi mười hai giờ tính đến lúc đến khách sạn."
  },
  {
    "id": 1161,
    "sentence": "She ______ (research) the topic intensively for months by the conference date.",
    "verb": "research",
    "answer": "will have been researching",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the conference",
      "for"
    ],
    "vi": "Cô ấy sẽ đã nghiên cứu chuyên sâu chủ đề này hàng tháng tính đến ngày hội nghị."
  },
  {
    "id": 1162,
    "sentence": "I ______ (prepare) for the examination for the entire academic year by then.",
    "verb": "prepare",
    "answer": "will have been preparing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by then",
      "for"
    ],
    "vi": "Tôi sẽ đã chuẩn bị cho kỳ thi suốt cả năm học vào lúc đó."
  },
  {
    "id": 1163,
    "sentence": "They ______ (negotiate) the deal for several months by the signing date.",
    "verb": "negotiate",
    "answer": "will have been negotiating",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the signing",
      "for"
    ],
    "vi": "Họ sẽ đã đàm phán thỏa thuận trong nhiều tháng tính đến ngày ký kết."
  },
  {
    "id": 1164,
    "sentence": "He ______ (train) for the championship for over a year by the event.",
    "verb": "train",
    "answer": "will have been training",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the event",
      "for over"
    ],
    "vi": "Anh ấy sẽ đã tập luyện cho giải vô địch hơn một năm tính đến sự kiện."
  },
  {
    "id": 1165,
    "sentence": "We ______ (monitor) the project closely for six months by the review meeting.",
    "verb": "monitor",
    "answer": "will have been monitoring",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the review",
      "for"
    ],
    "vi": "Chúng tôi sẽ đã theo dõi chặt chẽ dự án sáu tháng tính đến cuộc họp đánh giá."
  },
  {
    "id": 1166,
    "sentence": "She ______ (write) her dissertation for nearly three years by the submission deadline.",
    "verb": "write",
    "answer": "will have been writing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the submission",
      "for"
    ],
    "vi": "Cô ấy sẽ đã viết luận án gần ba năm tính đến hạn nộp."
  },
  {
    "id": 1167,
    "sentence": "I ______ (live) in this city for a decade by the time I consider moving.",
    "verb": "live",
    "answer": "will have been living",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time",
      "for"
    ],
    "vi": "Tôi sẽ đã sống ở thành phố này một thập kỷ trước khi cân nhắc chuyển đi."
  },
  {
    "id": 1168,
    "sentence": "They ______ (campaign) for the cause for years by the time legislation is passed.",
    "verb": "campaign",
    "answer": "will have been campaigning",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time",
      "for"
    ],
    "vi": "Họ sẽ đã vận động cho sự nghiệp này nhiều năm trước khi luật được thông qua."
  },
  {
    "id": 1169,
    "sentence": "He ______ (work) on the innovative solution for months by the product launch.",
    "verb": "work",
    "answer": "will have been working",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the product",
      "for"
    ],
    "vi": "Anh ấy sẽ đã làm việc trên giải pháp sáng tạo hàng tháng tính đến ngày ra mắt sản phẩm."
  },
  {
    "id": 1170,
    "sentence": "We ______ (collaborate) with the international partners for two years by then.",
    "verb": "collaborate",
    "answer": "will have been collaborating",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by then",
      "for"
    ],
    "vi": "Chúng tôi sẽ đã hợp tác với các đối tác quốc tế hai năm vào lúc đó."
  },
  {
    "id": 1171,
    "sentence": "She ______ (recover) from the injury for weeks by the time the season starts.",
    "verb": "recover",
    "answer": "will have been recovering",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time",
      "for"
    ],
    "vi": "Cô ấy sẽ đã hồi phục sau chấn thương hàng tuần tính đến lúc mùa giải bắt đầu."
  },
  {
    "id": 1172,
    "sentence": "I ______ (search) for a permanent position for six months by next March.",
    "verb": "search",
    "answer": "will have been searching",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by next March",
      "for"
    ],
    "vi": "Tôi sẽ đã tìm kiếm một vị trí ổn định sáu tháng vào tháng Ba tới."
  },
  {
    "id": 1173,
    "sentence": "They ______ (develop) the software platform for three years by the release date.",
    "verb": "develop",
    "answer": "will have been developing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the release",
      "for"
    ],
    "vi": "Họ sẽ đã phát triển nền tảng phần mềm ba năm tính đến ngày phát hành."
  },
  {
    "id": 1174,
    "sentence": "He ______ (study) for his professional qualifications for four years by graduation.",
    "verb": "study",
    "answer": "will have been studying",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by graduation",
      "for"
    ],
    "vi": "Anh ấy sẽ đã học để lấy bằng cấp nghề nghiệp bốn năm tính đến lúc tốt nghiệp."
  },
  {
    "id": 1175,
    "sentence": "We ______ (wait) for regulatory approval for months by the time it is granted.",
    "verb": "wait",
    "answer": "will have been waiting",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time",
      "for"
    ],
    "vi": "Chúng tôi sẽ đã đợi phê duyệt quy định hàng tháng trước khi được cấp."
  },
  {
    "id": 1176,
    "sentence": "She ______ (teach) underprivileged students for a decade by her retirement.",
    "verb": "teach",
    "answer": "will have been teaching",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by her retirement",
      "for"
    ],
    "vi": "Cô ấy sẽ đã dạy học sinh thiệt thòi một thập kỷ tính đến lúc nghỉ hưu."
  },
  {
    "id": 1177,
    "sentence": "I ______ (use) this software system for five years by the time it is replaced.",
    "verb": "use",
    "answer": "will have been using",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time",
      "for"
    ],
    "vi": "Tôi sẽ đã sử dụng hệ thống phần mềm này năm năm trước khi nó được thay thế."
  },
  {
    "id": 1178,
    "sentence": "They ______ (investigate) the environmental impact for years by the final report.",
    "verb": "investigate",
    "answer": "will have been investigating",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the final",
      "for"
    ],
    "vi": "Họ sẽ đã điều tra tác động môi trường nhiều năm tính đến báo cáo cuối cùng."
  },
  {
    "id": 1179,
    "sentence": "He ______ (save) consistently for a decade by the time he purchases the property.",
    "verb": "save",
    "answer": "will have been saving",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time",
      "for"
    ],
    "vi": "Anh ấy sẽ đã tiết kiệm đều đặn một thập kỷ trước khi mua bất động sản."
  },
  {
    "id": 1180,
    "sentence": "We ______ (observe) the market trends carefully for months by the decision point.",
    "verb": "observe",
    "answer": "will have been observing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the decision",
      "for"
    ],
    "vi": "Chúng tôi sẽ đã quan sát xu hướng thị trường cẩn thận hàng tháng tính đến thời điểm quyết định."
  },
  {
    "id": 1181,
    "sentence": "She ______ (participate) in the volunteer programme for three years by next summer.",
    "verb": "participate",
    "answer": "will have been participating",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by next summer",
      "for"
    ],
    "vi": "Cô ấy sẽ đã tham gia chương trình tình nguyện ba năm vào mùa hè tới."
  },
  {
    "id": 1182,
    "sentence": "I ______ (commute) to the city centre for eight years by the time I relocate.",
    "verb": "commute",
    "answer": "will have been commuting",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time",
      "for"
    ],
    "vi": "Tôi sẽ đã đi lại đến trung tâm thành phố tám năm trước khi chuyển chỗ ở."
  },
  {
    "id": 1183,
    "sentence": "They ______ (promote) sustainable practices for over a decade by 2030.",
    "verb": "promote",
    "answer": "will have been promoting",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by 2030",
      "for over"
    ],
    "vi": "Họ sẽ đã thúc đẩy các thực hành bền vững hơn một thập kỷ vào năm 2030."
  },
  {
    "id": 1184,
    "sentence": "He ______ (manage) the department for seven years by the restructuring date.",
    "verb": "manage",
    "answer": "will have been managing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the restructuring",
      "for"
    ],
    "vi": "Anh ấy sẽ đã quản lý phòng ban bảy năm tính đến ngày tái cấu trúc."
  },
  {
    "id": 1185,
    "sentence": "We ______ (support) the community initiative for five years by the anniversary.",
    "verb": "support",
    "answer": "will have been supporting",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the anniversary",
      "for"
    ],
    "vi": "Chúng tôi sẽ đã hỗ trợ sáng kiến cộng đồng năm năm tính đến ngày kỷ niệm."
  },
  {
    "id": 1186,
    "sentence": "She ______ (research) renewable energy solutions for years by the breakthrough.",
    "verb": "research",
    "answer": "will have been researching",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the breakthrough",
      "for"
    ],
    "vi": "Cô ấy sẽ đã nghiên cứu các giải pháp năng lượng tái tạo nhiều năm tính đến bước đột phá."
  },
  {
    "id": 1187,
    "sentence": "I ______ (practise) mindfulness techniques for months by the time of the retreat.",
    "verb": "practise",
    "answer": "will have been practising",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time",
      "for"
    ],
    "vi": "Tôi sẽ đã luyện tập các kỹ thuật chánh niệm hàng tháng tính đến lúc khóa tu."
  },
  {
    "id": 1188,
    "sentence": "They ______ (expand) their operations gradually for a decade by that milestone.",
    "verb": "expand",
    "answer": "will have been expanding",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by that milestone",
      "for"
    ],
    "vi": "Họ sẽ đã mở rộng hoạt động dần dần một thập kỷ tính đến cột mốc đó."
  },
  {
    "id": 1189,
    "sentence": "He ______ (contribute) to the research field for fifteen years by his retirement.",
    "verb": "contribute",
    "answer": "will have been contributing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by his retirement",
      "for"
    ],
    "vi": "Anh ấy sẽ đã đóng góp cho lĩnh vực nghiên cứu mười lăm năm tính đến lúc nghỉ hưu."
  },
  {
    "id": 1190,
    "sentence": "We ______ (implement) the new policies for six months by the evaluation period.",
    "verb": "implement",
    "answer": "will have been implementing",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the evaluation",
      "for"
    ],
    "vi": "Chúng tôi sẽ đã triển khai các chính sách mới sáu tháng tính đến giai đoạn đánh giá."
  },
  {
    "id": 1191,
    "sentence": "By next month I ______ (work) here for five years.",
    "verb": "work",
    "answer": "will have been working",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "By next month",
      "for"
    ],
    "vi": "Vào tháng tới tôi sẽ đã làm việc ở đây được năm năm."
  },
  {
    "id": 1192,
    "sentence": "She ______ (study) English for ten years by the time she graduates.",
    "verb": "study",
    "answer": "will have been studying",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time",
      "for"
    ],
    "vi": "Cô ấy sẽ đã học tiếng Anh mười năm tính đến lúc tốt nghiệp."
  },
  {
    "id": 1193,
    "sentence": "They ______ (live) in this city for twenty years by 2030.",
    "verb": "live",
    "answer": "will have been living",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by 2030",
      "for"
    ],
    "vi": "Họ sẽ đã sống ở thành phố này hai mươi năm vào năm 2030."
  },
  {
    "id": 1194,
    "sentence": "He ______ (drive) for eight hours by the time he reaches the city.",
    "verb": "drive",
    "answer": "will have been driving",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time",
      "for"
    ],
    "vi": "Anh ấy sẽ đã lái xe tám giờ tính đến lúc đến thành phố."
  },
  {
    "id": 1195,
    "sentence": "We ______ (wait) for the results for weeks by then.",
    "verb": "wait",
    "answer": "will have been waiting",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by then",
      "for"
    ],
    "vi": "Chúng tôi sẽ đã đợi kết quả hàng tuần vào lúc đó."
  },
  {
    "id": 1196,
    "sentence": "I ______ (teach) at this school for fifteen years by next June.",
    "verb": "teach",
    "answer": "will have been teaching",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by next June",
      "for"
    ],
    "vi": "Tôi sẽ đã dạy ở trường này mười lăm năm vào tháng Sáu tới."
  },
  {
    "id": 1197,
    "sentence": "She ______ (practise) the piano for three hours by 6 p.m.",
    "verb": "practise",
    "answer": "will have been practising",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by 6 p.m.",
      "for"
    ],
    "vi": "Cô ấy sẽ đã luyện piano ba giờ tính đến 6 giờ chiều."
  },
  {
    "id": 1198,
    "sentence": "They ______ (build) the bridge for two years by the completion date.",
    "verb": "build",
    "answer": "will have been building",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the completion date",
      "for"
    ],
    "vi": "Họ sẽ đã xây cầu hai năm tính đến ngày hoàn thành."
  },
  {
    "id": 1199,
    "sentence": "He ______ (run) for two hours by the time he finishes the race.",
    "verb": "run",
    "answer": "will have been running",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time",
      "for"
    ],
    "vi": "Anh ấy sẽ đã chạy hai giờ tính đến lúc kết thúc cuộc đua."
  },
  {
    "id": 1200,
    "sentence": "We ______ (travel) for twelve hours by the time we arrive.",
    "verb": "travel",
    "answer": "will have been travelling",
    "blanks": 1,
    "tense": "Future Perfect Continuous",
    "explanation": "Hành động sẽ đã và đang diễn ra trong một khoảng thời gian tính đến một thời điểm trong tương lai. Dấu hiệu: by + time, for + duration, by the time...",
    "signals": [
      "by the time",
      "for"
    ],
    "vi": "Chúng tôi sẽ đã đi mười hai giờ tính đến lúc đến nơi."
  }
];
