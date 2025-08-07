<%@ page import="java.util.*" %>
<%@ page session="true" %>
<!DOCTYPE html>
<html>
<head>
    <title>Login - Online Quiz</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="login-container">
        <h2>Online Quiz Login</h2>
        <form method="post" action="quiz.jsp">
            <label>Username:</label>
            <input type="text" name="username" required>
            <label>Password:</label>
            <input type="password" name="password" required>
            <button type="submit">Login</button>
        </form>
        <% 
            if (request.getParameter("error") != null) {
        %>
        <p class="error">Invalid username or password</p>
        <% } %>
    </div>
</body>
</html>
