<%@ page language="java" contentType="text/html; charset=UTF-8" %>
<%@ page session="true" %>
<%
    String username = request.getParameter("username");
    session.setAttribute("username", username);
%>
<!DOCTYPE html>
<html>
<head>
    <title>Online Quiz</title>
    <link rel="stylesheet" href="style.css">
    <script src="questions.js"></script>
</head>
<body onload="startQuiz()">
    <div class="quiz-header">
        <h2>Welcome, <%= username %>!</h2>
        <div id="timer">Time Left: 30:00</div>
    </div>

    <form id="quizForm" onsubmit="return false;">
        <div id="quiz-container"></div>
        <button type="button" onclick="finishQuiz()">Finish Quiz</button>
    </form>
</body>
</html>
