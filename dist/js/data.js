// The content you are most likely to change. Save this file and reload the page.

// Jobs and education, newest first. icon is "work" or "school".
const EXPERIENCE = [
  { when: "Aug 2022 to now", title: "Engineer", place: "Sage", icon: "work",
    text: "Sage ID authentication, the Self Service Portal, and invoice and accounts receivable (AR) automation.",
    tech: "Ruby on Rails, React, Redux, OpenID Connect, Docker" },
  { when: "Jul 2021 to Aug 2022", title: "Associate Software Engineer", place: "HighRadius", icon: "work",
    text: "Full stack development, with React on the front end and Java with Spring MVC on the back end.",
    tech: "React, Java, Spring MVC" },
  { when: "Jun 2020 to Jul 2021", title: "Software Intern", place: "HighRadius", icon: "work", text: "", tech: "" },
  { when: "2017 to 2021", title: "BTech, Computer Science", place: "KIIT, Kalinga Institute of Industrial Technology", icon: "school", text: "", tech: "" },
];

// type must be one of: "AI and data", "Web", "Desktop", "Hardware"
// icon is the name of a symbol at the top of the body in index.html, without "i-"
const PROJECTS = [
  { title: "File type searcher", type: "Desktop", icon: "folder_open", tech: "C++17", repo: "File-Type-Searcher",
    text: "Finds every file of a chosen type and opens it, built on the C++17 filesystem library." },
  { title: "Java file sharer", type: "Desktop", icon: "lan", tech: "Java, Swing", repo: "Java_Gui_File_Sharer",
    text: "A desktop app for sending files between two PCs." },
  { title: "Python file sharing", type: "Desktop", icon: "hub", tech: "Python, sockets", repo: "Python_share_app",
    text: "Shares files between Windows and Linux. Each side can be the server or the client." },
  { title: "VLC stream sharing", type: "Desktop", icon: "cast", tech: "Python, VLC", repo: "Python_Share_VLC_Stream",
    text: "Shares music or video, then plays and pauses it on both machines together." },
  { title: "Process-specific keylogger", type: "Desktop", icon: "keyboard", tech: "Python", repo: "Process_specific_keylogger",
    text: "A study of process handling: records keys only while one chosen app is in the active window." },
  { title: "Neural net from scratch", type: "AI and data", icon: "neurology", tech: "Python, NumPy", repo: "Neural_Net",
    text: "A classifier inspired by TensorFlow Playground, written with NumPy only." },
  { title: "Linear regression", type: "AI and data", icon: "show_chart", tech: "Python", repo: "Linear-Regression",
    text: "Gradient descent and other methods worked out in plain maths, with no ML library." },
  { title: "Face detection CNN", type: "AI and data", icon: "image_search", tech: "PyTorch", repo: "CNN_",
    text: "A convolutional network for detecting faces." },
  { title: "COVID-19 analysis", type: "AI and data", icon: "coronavirus", tech: "Jupyter, Python", repo: "covid19-mayadata",
    text: "Clustering and visual analysis of COVID-19 data, made for the MayaData hackathon." },
  { title: "Arduino and NodeMCU", type: "Hardware", icon: "smart_toy", tech: "C++, Arduino", repo: "Node-Mcu-projects",
    text: "Board projects, including robots that avoid obstacles and follow voice commands." },
];
