<%@ page language="java" contentType="text/html; charset=UTF-8"%>
<%@ page session="true" %>
<%
    String username = (String) session.getAttribute("username");
%>
<!DOCTYPE html>
<html>
<head>
    <title>Quiz Submitted</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="result-box">
        <h2>Thank you, <%= username %>!</h2>
        <p>Your quiz has been submitted.</p>
    </div>
</body>
</html>
