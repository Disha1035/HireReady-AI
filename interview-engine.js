const InterviewEngine = (() => {
  const API_URL = '/api/message';

  function getDomainConfig(domainKey) {
    const configs = {
      java: {
        title: 'Java AI Mock Interview',
        domainLabel: 'Java',
        interviewerName: 'Maya',
        totalQuestions: 12,
        durationSeconds: 30 * 60,
        categories: ['Java Basics', 'OOP Concepts', 'Strings', 'Arrays', 'Collections Framework', 'Exception Handling', 'Multithreading', 'JDBC', 'Java 8', 'Spring Boot'],
        fallbackQuestions: {
          'Java Basics': 'What are the main features of Java and why is it platform independent?',
          'OOP Concepts': 'Explain the four pillars of OOP with a Java example.',
          'Strings': 'Why are String objects immutable in Java?',
          'Arrays': 'What is the difference between an array and an ArrayList?',
          'Collections Framework': 'What is the difference between List, Set, and Map?',
          'Exception Handling': 'What is the difference between checked and unchecked exceptions?',
          'Multithreading': 'What is the difference between process and thread?',
          'JDBC': 'What is JDBC and how does PreparedStatement help?',
          'Java 8': 'What are lambda expressions and where are they used?',
          'Spring Boot': 'What does auto-configuration mean in Spring Boot?'
        },
        welcome: 'Welcome to the Java AI Mock Interview. I will ask you Java interview questions one by one exactly like a real interviewer. Answer each question, and I will provide feedback.'
      },
      python: {
        title: 'Python AI Mock Interview',
        domainLabel: 'Python',
        interviewerName: 'Ava',
        totalQuestions: 12,
        durationSeconds: 30 * 60,
        categories: ['Python Basics', 'Functions', 'Lists', 'Tuples', 'Dictionaries', 'OOP', 'File Handling', 'Exception Handling', 'NumPy', 'Pandas'],
        fallbackQuestions: {
          'Python Basics': 'What are the main features of Python, and why is it popular?',
          'Functions': 'What is the difference between args and kwargs?',
          'Lists': 'How do lists differ from tuples in Python?',
          'Tuples': 'Why are tuples immutable?',
          'Dictionaries': 'How does a dictionary work in Python?',
          'OOP': 'Explain inheritance in Python.',
          'File Handling': 'How do you read and write files in Python?',
          'Exception Handling': 'What is the purpose of try, except, finally?',
          'NumPy': 'Why is NumPy used in data science?',
          'Pandas': 'What are Series and DataFrame in Pandas?'
        },
        welcome: 'Welcome to the Python AI Mock Interview. I will ask Python interview questions one by one exactly like a real interviewer. Answer each question, and I will provide feedback.'
      },
      webdevelopment: {
        title: 'Web Development AI Mock Interview',
        domainLabel: 'Web Development',
        interviewerName: 'Noah',
        totalQuestions: 12,
        durationSeconds: 30 * 60,
        categories: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'DOM', 'APIs', 'React Basics', 'UI/UX'],
        fallbackQuestions: {
          'HTML': 'What is semantic HTML and why does it matter?',
          'CSS': 'What is the difference between flexbox and grid?',
          'JavaScript': 'Explain the difference between var, let, and const.',
          'Responsive Design': 'How do you make a page responsive?',
          'DOM': 'What is the DOM and how do you manipulate it?',
          'APIs': 'What is an API and how do you call one from the browser?',
          'React Basics': 'What is the purpose of components in React?',
          'UI/UX': 'What makes an interface user friendly?'
        },
        welcome: 'Welcome to the Web Development AI Mock Interview. I will ask web interview questions one by one exactly like a real interviewer. Answer each question, and I will provide feedback.'
      },
      c: {
        title: 'C AI Mock Interview',
        domainLabel: 'C',
        interviewerName: 'Iris',
        totalQuestions: 12,
        durationSeconds: 30 * 60,
        categories: ['Variables', 'Data Types', 'Loops', 'Arrays', 'Functions', 'Pointers', 'Structures', 'Dynamic Memory Allocation'],
        fallbackQuestions: {
          'Variables': 'What is the difference between local, global, and static variables in C?',
          'Data Types': 'What are the primitive data types in C?',
          'Loops': 'What is the difference between for, while, and do-while loops?',
          'Arrays': 'How are arrays stored in memory?',
          'Functions': 'What is the difference between call by value and call by reference in C?',
          'Pointers': 'What is a pointer and why is it useful?',
          'Structures': 'What is the purpose of a structure in C?',
          'Dynamic Memory Allocation': 'How do malloc and free work?'
        },
        welcome: 'Welcome to the C AI Mock Interview. I will ask C interview questions one by one exactly like a real interviewer. Answer each question, and I will provide feedback.'
      },
      cpp: {
        title: 'C++ AI Mock Interview',
        domainLabel: 'C++',
        interviewerName: 'Leo',
        totalQuestions: 12,
        durationSeconds: 30 * 60,
        categories: ['OOP', 'Constructors', 'Destructors', 'Inheritance', 'Polymorphism', 'Templates', 'STL'],
        fallbackQuestions: {
          'OOP': 'What are the main pillars of OOP in C++?',
          'Constructors': 'What is a constructor and how is it different from a normal function?',
          'Destructors': 'What is a destructor used for?',
          'Inheritance': 'How does inheritance work in C++?',
          'Polymorphism': 'What is runtime polymorphism?',
          'Templates': 'Why do we use templates in C++?',
          'STL': 'What are the main components of the Standard Template Library?'
        },
        welcome: 'Welcome to the C++ AI Mock Interview. I will ask C++ interview questions one by one exactly like a real interviewer. Answer each question, and I will provide feedback.'
      },
      javascript: {
        title: 'JavaScript AI Mock Interview',
        domainLabel: 'JavaScript',
        interviewerName: 'Zoe',
        totalQuestions: 12,
        durationSeconds: 30 * 60,
        categories: ['Variables', 'Functions', 'Closures', 'Hoisting', 'DOM', 'Events', 'Promises', 'Async/Await', 'ES6'],
        fallbackQuestions: {
          'Variables': 'What is the difference between var, let, and const?',
          'Functions': 'What are arrow functions and how are they different?',
          'Closures': 'What is a closure in JavaScript?',
          'Hoisting': 'What is hoisting?',
          'DOM': 'How do you manipulate the DOM?',
          'Events': 'How do event listeners work?',
          'Promises': 'What problem do Promises solve?',
          'Async/Await': 'How does async/await simplify asynchronous code?',
          'ES6': 'Name a few ES6 features that improved JavaScript.'
        },
        welcome: 'Welcome to the JavaScript AI Mock Interview. I will ask JavaScript interview questions one by one exactly like a real interviewer. Answer each question, and I will provide feedback.'
      },
      technical: {
        title: 'Technical AI Mock Interview',
        domainLabel: 'Technical',
        interviewerName: 'Riya',
        totalQuestions: 12,
        durationSeconds: 30 * 60,
        categories: ['Self Introduction', 'Computer Fundamentals', 'Programming Basics', 'OOP', 'DBMS', 'SQL', 'Operating Systems', 'Networking', 'Data Structures', 'Project Discussion', 'Problem Solving', 'HR Technical'],
        fallbackQuestions: {
          'Self Introduction': 'Tell me about yourself and mention one technical project or skill you are confident in.',
          'Computer Fundamentals': 'What is the difference between hardware, software, and an operating system?',
          'Programming Basics': 'What is the difference between a compiler and an interpreter?',
          'OOP': 'Explain the four pillars of object-oriented programming with a simple example.',
          'DBMS': 'What is a database management system, and why do we use it?',
          'SQL': 'What is the difference between WHERE and HAVING in SQL?',
          'Operating Systems': 'What is the difference between a process and a thread?',
          'Networking': 'What happens when you type a website URL in a browser and press Enter?',
          'Data Structures': 'What is the difference between an array, stack, and queue?',
          'Project Discussion': 'Explain one project you built, including the problem, technology used, and your role.',
          'Problem Solving': 'How would you approach debugging a program that suddenly stops working?',
          'HR Technical': 'Why should we select you for a technical role?'
        },
        welcome: 'Welcome to the Technical AI Mock Interview. I will ask general technical interview questions one by one, starting easy and gradually becoming more challenging. Answer clearly, and I will provide feedback after each answer.'
      }
    };

    return configs[domainKey] || configs.java;
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
  }

  function safeArray(value, fallback) {
    const items = Array.isArray(value) ? value : String(value || '').split('\n').map((item) => item.trim()).filter(Boolean);
    return items.length ? items : fallback;
  }

  async function callApi(payload) {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      return null;
    }
  }

  function speak(text) {
    return new Promise((resolve) => {
      if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) {
        resolve();
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1;
      utterance.volume = 1;
      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();
      window.speechSynthesis.speak(utterance);
    });
  }

  function createFallbackEvaluation(config, state) {
    const overall = Math.min(100, 55 + Math.round((state.correctCount * 8) + (state.partialCount * 4)));
    const communication = Math.min(100, 50 + Math.round(state.answerLengths.reduce((acc, len) => acc + (len > 100 ? 7 : 4), 0)));
    const technical = Math.min(100, 50 + Math.round((state.correctCount * 9) + (state.partialCount * 5)));
    const confidence = Math.min(100, 48 + Math.round((state.answerLengths.filter((len) => len > 80).length * 6)));
    const level = overall >= 85 ? 'Excellent' : overall >= 70 ? 'Good' : overall >= 55 ? 'Average' : 'Needs Improvement';
    return {
      confidence,
      fluency: communication,
      communication,
      technical,
      problem_solving: technical,
      keywords: 68,
      overall,
      percentage: overall,
      strengths: state.strengths.length ? state.strengths : ['Stayed engaged throughout the mock interview.', 'Answered the technical prompts with focus.'],
      areas: state.weaknesses.length ? state.weaknesses : ['Add more examples and implementation details.'],
      weaknesses: state.weaknesses.length ? state.weaknesses : ['Some answers could be more structured.'],
      topics_to_improve: state.topics.length ? state.topics : [config.domainLabel, 'Core fundamentals', 'Practical examples'],
      performance_level: level,
      interview_summary: `The candidate completed a ${config.domainLabel} mock interview with ${state.correctCount + state.partialCount + state.needsCount} evaluated answers.`,
      recommended_resources: ['Official documentation', 'Interview preparation notes', 'Hands-on project practice']
    };
  }

  async function init(domainKey) {
    const config = getDomainConfig(domainKey);
    const elements = {
      title: document.querySelector('title'),
      pageHeading: document.getElementById('pageHeading'),
      domainName: document.getElementById('domainName'),
      interviewerName: document.getElementById('interviewerName'),
      welcomeBox: document.getElementById('welcomeBox'),
      questionText: document.getElementById('questionText'),
      feedbackText: document.getElementById('feedbackText'),
      statusText: document.getElementById('statusText'),
      progressBar: document.getElementById('progressBarFill'),
      progressText: document.getElementById('progressText'),
      questionCounter: document.getElementById('questionCounter'),
      currentQuestionText: document.getElementById('currentQuestionText'),
      timerText: document.getElementById('timerText'),
      timerChip: document.getElementById('timerChip'),
      questionChip: document.getElementById('questionChip'),
      categoryChip: document.getElementById('categoryChip'),
      difficultyChip: document.getElementById('difficultyChip'),
      apiStatus: document.getElementById('apiStatus'),
      answerBox: document.getElementById('answerBox'),
      micBtn: document.getElementById('micBtn'),
      voiceNote: document.getElementById('voiceNote'),
      submitBtn: document.getElementById('submitBtn'),
      skipBtn: document.getElementById('skipBtn'),
      nextBtn: document.getElementById('nextBtn'),
      endBtn: document.getElementById('endBtn'),
      history: document.getElementById('history'),
      feedbackBox: document.getElementById('feedbackBox'),
      feedbackMeta: document.getElementById('feedbackMeta'),
      feedbackStatus: document.getElementById('feedbackStatus'),
      correctPct: document.getElementById('correctPct'),
      technicalFeedback: document.getElementById('technicalFeedback'),
      improvementSuggestions: document.getElementById('improvementSuggestions'),
      correctExplanation: document.getElementById('correctExplanation'),
      finalReport: document.getElementById('finalReport'),
      finalScore: document.getElementById('finalScore'),
      technicalScore: document.getElementById('technicalScore'),
      communicationScore: document.getElementById('communicationScore'),
      confidenceScore: document.getElementById('confidenceScore'),
      performanceLevel: document.getElementById('performanceLevel'),
      strengthsList: document.getElementById('strengthsList'),
      weaknessesList: document.getElementById('weaknessesList'),
      topicsList: document.getElementById('topicsList'),
      resourcesList: document.getElementById('resourcesList'),
      interviewSummary: document.getElementById('interviewSummary'),
      certificateMessage: document.getElementById('certificateMessage'),
      restartBtn: document.getElementById('restartBtn'),
    };

    const state = {
      started: false,
      questionIndex: 0,
      currentQuestion: '',
      conversation: [],
      timer: config.durationSeconds,
      timerHandle: null,
      questionAnswered: false,
      currentCategory: config.categories[0],
      correctCount: 0,
      partialCount: 0,
      needsCount: 0,
      answerLengths: [],
      strengths: [],
      weaknesses: [],
      topics: [],
    };

    const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;
    let recognitionActive = false;
    let recognitionShouldReset = false;

    function setVoiceNote(text) {
      elements.voiceNote.textContent = text;
    }

    function stopMic(preserveMessage = false) {
      if (!recognition) return;
      recognitionShouldReset = true;
      recognition.stop();
      recognitionActive = false;
      elements.micBtn.classList.remove('recording');
      elements.micBtn.textContent = 'Start Mic';
      if (!preserveMessage) {
        setVoiceNote('Use your microphone to answer out loud. The AI will speak each question.');
      }
    }

    function startMic() {
      if (!recognition) {
        setVoiceNote('Voice input is not supported in this browser.');
        return;
      }
      if (recognitionActive) {
        stopMic();
        return;
      }

      elements.answerBox.focus();
      recognitionShouldReset = false;
      try {
        recognition.start();
      } catch (error) {
        setVoiceNote('Could not start the microphone. Please try again.');
      }
    }

    if (SpeechRecognitionClass) {
      recognition = new SpeechRecognitionClass();
      recognition.lang = 'en-US';
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recognition.onstart = () => {
        recognitionActive = true;
        elements.micBtn.classList.add('recording');
        elements.micBtn.textContent = 'Stop Mic';
        setVoiceNote('Listening... speak your answer and press Stop Mic or Submit Answer when ready.');
      };
      recognition.onresult = (event) => {
        let transcript = '';
        for (let index = event.resultIndex; index < event.results.length; index += 1) {
          transcript += `${event.results[index][0].transcript} `;
        }
        const trimmedTranscript = transcript.trim();
        if (trimmedTranscript) {
          elements.answerBox.value = trimmedTranscript;
        }
      };
      recognition.onerror = (event) => {
        recognitionActive = false;
        elements.micBtn.classList.remove('recording');
        elements.micBtn.textContent = 'Start Mic';
        setVoiceNote(`Mic error: ${event.error}. Try again or type your answer.`);
      };
      recognition.onend = () => {
        recognitionActive = false;
        elements.micBtn.classList.remove('recording');
        elements.micBtn.textContent = 'Start Mic';
        if (recognitionShouldReset) {
          recognitionShouldReset = false;
          return;
        }
        setVoiceNote('Use your microphone to answer out loud. The AI will speak each question.');
      };
    }

    function setStatus(text) {
      elements.statusText.textContent = text;
      elements.feedbackMeta.textContent = text;
      elements.feedbackStatus.textContent = text;
    }

    function setApiStatus(text) {
      elements.apiStatus.textContent = text;
    }

    function addHistory(role, text) {
      const item = document.createElement('div');
      item.className = `log ${role}`;
      item.textContent = text;
      elements.history.prepend(item);
    }

    function updateTimer() {
      const formatted = formatTime(state.timer);
      elements.timerText.textContent = formatted;
      elements.timerChip.textContent = `Timer ${formatted}`;
    }

    function updateQuestionUI() {
      const displayIndex = Math.min(state.questionIndex + 1, config.totalQuestions);
      const progress = Math.round((state.questionIndex / config.totalQuestions) * 100);
      elements.questionCounter.textContent = `Question ${displayIndex}/${config.totalQuestions}`;
      elements.questionChip.textContent = `Question ${displayIndex}/${config.totalQuestions}`;
      elements.currentQuestionText.textContent = `${displayIndex} / ${config.totalQuestions}`;
      elements.progressText.textContent = `${progress}%`;
      elements.progressBar.style.width = `${progress}%`;
      elements.categoryChip.textContent = state.currentCategory;
      elements.difficultyChip.textContent = getDifficulty(state.questionIndex);
    }

    function getDifficulty(index) {
      if (index < 3) return 'Easy';
      if (index < 8) return 'Medium';
      return 'Hard';
    }

    function renderList(target, items, fallbackItems) {
      target.innerHTML = '';
      const resolved = safeArray(items, fallbackItems);
      resolved.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        target.appendChild(li);
      });
    }

    function parseFeedback(reply, localResult) {
      const text = (reply || '').toLowerCase();
      if (text.includes('correct')) return { label: 'Correct', ...localResult, replyText: reply };
      if (text.includes('partially')) return { label: 'Partially Correct', ...localResult, replyText: reply };
      if (text.includes('needs improvement')) return { label: 'Needs Improvement', ...localResult, replyText: reply };
      return localResult;
    }

    function localFeedback(answer) {
      const text = answer.toLowerCase();
      const strong = /define|explain|because|example|inheritance|polymorphism|stream|promise|closure|pointer|array|function|class|object|sql|dom|event|async/.test(text);
      const detailed = answer.length > 100;
      if (strong && detailed) {
        return {
          label: 'Correct',
          correctnessPercent: 92,
          technicalFeedback: 'Good answer. You included the core concept and enough detail to show understanding.',
          improvementSuggestions: 'Keep using a clear structure: definition, internal working, and one example.',
          correctExplanation: 'A strong answer should define the concept, describe how it works, and mention where it is used in practice.'
        };
      }
      if (strong || detailed) {
        return {
          label: 'Partially Correct',
          correctnessPercent: 72,
          technicalFeedback: 'You covered the topic, but the explanation needs more depth or a better example.',
          improvementSuggestions: 'Add the missing detail, explain the reasoning, and show a practical example.',
          correctExplanation: 'A complete answer should combine definition, internal working, and use cases.'
        };
      }
      return {
        label: 'Needs Improvement',
        correctnessPercent: 48,
        technicalFeedback: 'The answer is too brief or misses the central idea.',
        improvementSuggestions: 'Try answering in 3 parts: what it is, how it works, and why it matters.',
        correctExplanation: 'The correct answer should include a definition, the mechanism, and a short real-world example.'
      };
    }

    function updateRunningScores(result, category) {
      state.answerLengths.push((result.answer || '').length);
      if (result.label === 'Correct') {
        state.correctCount += 1;
        state.strengths.push(`Strong understanding of ${category}.`);
      } else if (result.label === 'Partially Correct') {
        state.partialCount += 1;
      } else {
        state.needsCount += 1;
        state.weaknesses.push(`Needs deeper understanding of ${category}.`);
        if (!state.topics.includes(category)) state.topics.push(category);
      }
    }

    async function askQuestion() {
      stopMic(true);
      if (state.questionIndex >= config.totalQuestions) {
        await finishInterview();
        return;
      }

      state.currentCategory = config.categories[Math.min(state.questionIndex, config.categories.length - 1)];
      updateQuestionUI();
      setStatus('Asking question');

      const apiResponse = await callApi({
        action: 'ask',
        q_index: state.questionIndex,
        total: config.totalQuestions,
        conversation: state.conversation,
        domain: config.domainLabel
      });

      if (apiResponse && apiResponse.reply) {
        state.currentQuestion = apiResponse.reply;
      } else {
        state.currentQuestion = `${state.currentCategory}: ${config.fallbackQuestions[state.currentCategory] || `Explain a key concept in ${config.domainLabel}.`}`;
      }

      elements.questionText.textContent = state.currentQuestion;
      elements.feedbackText.textContent = 'Answer like you are in a real interview. Be clear, direct, and technical.';
      addHistory('ai', state.currentQuestion);
      setStatus('Waiting for answer');
      speak(state.currentQuestion);
    }

    async function submitAnswer() {
      if (!state.started || state.questionAnswered) return;
      stopMic(true);
      const answer = elements.answerBox.value.trim();
      if (!answer) return;

      state.questionAnswered = true;
      state.conversation.push({ role: 'assistant', content: state.currentQuestion });
      state.conversation.push({ role: 'user', content: answer });
      addHistory('user', answer);
      setStatus('Evaluating answer');
      setApiStatus('AI API: Evaluating');

      const apiResponse = await callApi({
        action: 'answer',
        q_index: state.questionIndex,
        total: config.totalQuestions,
        conversation: state.conversation,
        domain: config.domainLabel,
        question: state.currentQuestion,
        answer
      });

      let result = localFeedback(answer);
      result.answer = answer;

      if (apiResponse && apiResponse.reply) {
        const lower = apiResponse.reply.toLowerCase();
        if (lower.includes('correct')) result.label = 'Correct';
        else if (lower.includes('partially')) result.label = 'Partially Correct';
        else if (lower.includes('needs improvement')) result.label = 'Needs Improvement';
        result.technicalFeedback = apiResponse.reply;
        if (apiResponse.metrics) {
          result.correctnessPercent = apiResponse.metrics.percentage || result.correctnessPercent;
          result.improvementSuggestions = apiResponse.metrics.areas ? safeArray(apiResponse.metrics.areas, [result.improvementSuggestions]).join(' '): result.improvementSuggestions;
          result.correctExplanation = apiResponse.metrics.interview_summary || result.correctExplanation;
        }
      }

      updateRunningScores(result, state.currentCategory);
      elements.correctPct.textContent = `${result.correctnessPercent}%`;
      elements.technicalFeedback.textContent = result.technicalFeedback;
      elements.improvementSuggestions.textContent = result.improvementSuggestions;
      elements.correctExplanation.textContent = result.correctExplanation;
      elements.feedbackBox.classList.add('active');
      addHistory('ai', `${result.label}. ${result.technicalFeedback} ${result.correctExplanation}`);
      speak(`${result.label}. ${result.technicalFeedback} ${result.correctExplanation}`);

      state.questionIndex += 1;
      state.questionAnswered = false;
      elements.answerBox.value = '';
      updateQuestionUI();
      setStatus('Waiting for next question');

      if (state.questionIndex >= config.totalQuestions) {
        await finishInterview();
        return;
      }

      setTimeout(askQuestion, 600);
    }

    async function skipQuestion() {
      stopMic(true);
      if (!state.started) {
        await startInterview();
        return;
      }
      if (!state.questionAnswered) {
        state.weaknesses.push(`Skipped ${state.currentCategory}.`);
      }
      state.questionIndex += 1;
      state.questionAnswered = false;
      elements.answerBox.value = '';
      updateQuestionUI();
      if (state.questionIndex >= config.totalQuestions) {
        await finishInterview();
      } else {
        await askQuestion();
      }
    }

    async function finishInterview() {
      state.started = false;
      stopMic(true);
      if (state.timerHandle) clearInterval(state.timerHandle);
      setStatus('Generating report');
      setApiStatus('AI API: Final report');

      const apiResponse = await callApi({
        action: 'evaluate',
        q_index: state.questionIndex,
        total: config.totalQuestions,
        conversation: state.conversation,
        domain: config.domainLabel
      });

      const fallbackReport = createFallbackEvaluation(config, state);
      const report = apiResponse && apiResponse.metrics ? { ...fallbackReport, ...apiResponse.metrics } : fallbackReport;
      const finalScore = report.overall || report.percentage || fallbackReport.overall;
      const technicalScore = report.technical || fallbackReport.technical;
      const communicationScore = report.communication || fallbackReport.communication;
      const confidenceScore = report.confidence || fallbackReport.confidence;
      const performanceLevel = report.performance_level || report.performanceLevel || fallbackReport.performance_level;

      elements.finalScore.textContent = `${finalScore}%`;
      elements.technicalScore.textContent = `${technicalScore}%`;
      elements.communicationScore.textContent = `${communicationScore}%`;
      elements.confidenceScore.textContent = `${confidenceScore}%`;
      elements.performanceLevel.textContent = performanceLevel;
      renderList(elements.strengthsList, report.strengths, fallbackReport.strengths);
      renderList(elements.weaknessesList, report.weaknesses || report.areas, fallbackReport.weaknesses);
      renderList(elements.topicsList, report.topics_to_improve || report.topicsToImprove, fallbackReport.topics_to_improve);
      renderList(elements.resourcesList, report.recommended_resources, fallbackReport.recommended_resources);
      elements.interviewSummary.textContent = report.interview_summary || fallbackReport.interview_summary;
      elements.certificateMessage.textContent = 'Congratulations! You have successfully completed the AI Mock Interview.';
      elements.finalReport.classList.add('active');
      elements.questionText.textContent = 'Interview complete. Review your report below.';
      elements.feedbackText.textContent = report.interview_summary || fallbackReport.interview_summary;
      elements.questionCounter.textContent = `Question ${config.totalQuestions}/${config.totalQuestions}`;
      elements.questionChip.textContent = `Question ${config.totalQuestions}/${config.totalQuestions}`;
      elements.progressBar.style.width = '100%';
      elements.progressText.textContent = '100%';
      await speak(`Congratulations. You have successfully completed the AI Mock Interview. Your overall score is ${finalScore} percent.`);
      setStatus('Interview complete');
      setApiStatus('AI API: Complete');
    }

    function startTimer() {
      if (state.timerHandle) clearInterval(state.timerHandle);
      state.timerHandle = setInterval(() => {
        if (!state.started) return;
        state.timer -= 1;
        updateTimer();
        if (state.timer <= 0) {
          state.timer = 0;
          updateTimer();
          finishInterview();
        }
      }, 1000);
    }

    async function startInterview() {
      stopMic(true);
      state.started = true;
      state.questionIndex = 0;
      state.currentQuestion = '';
      state.conversation = [];
      state.timer = config.durationSeconds;
      state.questionAnswered = false;
      state.correctCount = 0;
      state.partialCount = 0;
      state.needsCount = 0;
      state.answerLengths = [];
      state.strengths = [];
      state.weaknesses = [];
      state.topics = [];
      elements.history.innerHTML = '';
      elements.finalReport.classList.remove('active');
      elements.feedbackBox.classList.remove('active');
      elements.welcomeBox.textContent = config.welcome;
      elements.domainName.textContent = config.domainLabel;
      elements.interviewerName.textContent = `AI Interviewer - ${config.interviewerName}`;
      elements.title.textContent = config.title;
      elements.pageHeading.textContent = config.title;
      elements.feedbackText.textContent = 'The interview will begin with easy questions and become more challenging.';
      updateTimer();
      updateQuestionUI();
      setStatus('Starting interview');
      setApiStatus('AI API: Connecting');
      startTimer();
      addHistory('ai', config.welcome);
      await askQuestion();
    }

    elements.submitBtn.addEventListener('click', submitAnswer);
    elements.skipBtn.addEventListener('click', skipQuestion);
    elements.nextBtn.addEventListener('click', async () => {
      if (!state.started) {
        await startInterview();
        return;
      }
      if (!state.questionAnswered && elements.answerBox.value.trim()) {
        await submitAnswer();
      } else {
        await skipQuestion();
      }
    });
    elements.endBtn.addEventListener('click', finishInterview);
    elements.restartBtn.addEventListener('click', startInterview);
    elements.micBtn.addEventListener('click', startMic);
    elements.answerBox.addEventListener('keydown', (event) => {
      if (event.ctrlKey && event.key === 'Enter') {
        submitAnswer();
      }
    });

    updateTimer();
    updateQuestionUI();
    setStatus('Ready to begin');
    elements.title.textContent = config.title;
    elements.pageHeading.textContent = config.title;
    elements.domainName.textContent = config.domainLabel;
    elements.interviewerName.textContent = `AI Interviewer - ${config.interviewerName}`;
    elements.welcomeBox.textContent = config.welcome;
    if (!recognition) {
      setVoiceNote('Voice input is not supported in this browser. You can still type your answer.');
      elements.micBtn.disabled = true;
    }

    return { startInterview };
  }

  return { init };
})();
