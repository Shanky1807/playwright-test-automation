function getTestCredentials(test) {
    const userEmail = process.env.TEST_USER_EMAIL;
    const userPassword = process.env.TEST_USER_PASSWORD;

    if (!userEmail || !userPassword) {
        test.skip(true, 'Set TEST_USER_EMAIL and TEST_USER_PASSWORD to run authenticated tests.');
    }

    return { userEmail, userPassword };
}

module.exports = { getTestCredentials };