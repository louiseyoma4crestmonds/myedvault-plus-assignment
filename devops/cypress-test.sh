#!/bin/sh

AWS_REGION="eu-west-2"
SENDER="admin@myedvault.com"
recepients="louis.eyoma@crestagile.com,eyomao@gmail.com,paul.effiong@crestagile.com,sage@crestagile.com,kenny.oyekanmi@crestagile.com"

#echo "Jenkins has started building and testing the myedvault-client application!" | mail -s "Building and Testing myedvault-client Application " $recepients

# Send Email using AWS SES 
SUBJECT_ONE="Myedvault deployment initiated"
BODY_TEXT_ONE="Jenkins has started Building and Testing myedvault-client Application"
BODY_HTML_ONE="<html><body>Jenkins has started Building and Testing myedvault-client Application</body></html>"
aws ses send-email \
    --region "$AWS_REGION" \
    --from "$SENDER" \
    --destination "ToAddresses=$recepients" \
    --message "Subject={Data=$SUBJECT_ONE. Charset=utf8}, Body={Text={Data=$BODY_TEXT_ONE, Charset=utf8}, Html={Data=$BODY_HTML_ONE, Charset=utf8}}"


echo "Navigating into jenkins workspace"
# cd /var/lib/jenkins/workspace/dev-one-saas-client
cd /var/lib/jenkins/workspace/dev-one-saas-client

echo "Installing dependencies..."
sudo apt update && sudo apt install -y libgtk-3-0 libgbm-dev libnotify4 libnss3 libxss1 libasound2 libatk1.0-0 libatk-bridge2.0-0 libx11-xcb1 libxcomposite1 libxcursor1 libxdamage1 libxrandr2 libxtst6 xdg-utils

# sudo apt-get install libgtk2.0-0 libgtk-3-0 libgbm-dev libnotify-dev libgconf-2-4 libnss3 libxss1 libasound2 libxtst6 xauth xvfb
./node_modules/.bin/cypress install

echo "Loading up node version manager"
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

echo "Install yarn globally if it does not exist"
npm install -g yarn

yarn add -D cypress-mochawesome-reporter
yarn add mochawesome-merge --save-dev


echo "Deleting old test files"
sudo rm -rf mochawesome-report

echo "Running cypress test"
yarn cypress run



if [ $? -eq 0 ]
    then
        sudo git add --all
        sudo git commit -m "Pipeline-Integration"

        git show-ref --verify --quiet refs/heads/staging
        if [ $? -gt 0 ]
            then 
                git branch staging
        else
            git branch -D staging
            git branch staging
        fi
        sudo chown -R jenkins:jenkins .git
        git push origin staging --force 

        # Send Email using AWS SES 
        SUBJECT_TWO="Myedvault Test Summary"
        BODY_TEXT_TWO="Myedvault Deploymnet and Testing has been completed and regression test passed"
        BODY_HTML_TWO="<html><body>Myedvault Deploymnet and Testing has been completed and regression test passed</body></html>"
        aws ses send-email \
            --region "$AWS_REGION" \
            --from "$SENDER" \
            --destination "ToAddresses=$recepients" \
            --message "Subject={Data=$SUBJECT_TWO. Charset=utf8}, Body={Text={Data=$BODY_TEXT_TWO, Charset=utf8}, Html={Data=$BODY_HTML_TWO, Charset=utf8}}"


        
        #echo "myedvault-client regression test passed" | mail -s "myedvault-client Passed Test" $recepients
    else
        # Send Email using AWS SES 
        SUBJECT_TWO="Myedvault Test Summary"
        BODY_TEXT_TWO="Myedvault Deploymnet and Testing has been completed and regression test failed"
        BODY_HTML_TWO="<html><body>Myedvault Deploymnet and Testing has been completed and regression test failed</body></html>"
        aws ses send-email \
            --region "$AWS_REGION" \
            --from "$SENDER" \
            --destination "ToAddresses=$recepients" \
            --message "Subject={Data=$SUBJECT_TWO. Charset=utf8}, Body={Text={Data=$BODY_TEXT_TWO, Charset=utf8}, Html={Data=$BODY_HTML_TWO, Charset=utf8}}"


        
        echo "myedvault-client regression test failed on pipeline" | mail -s "myedvault-client Test Failure" $recepients
fi


# sudo npx mochawesome-merge > myedvault-client-test-report.json
npx mochawesome-merge | iconv -f utf-8 -t utf-8 > myedvault-client-test-report.json
sudo rm -rf mochawesome-report

# iconv -f $(file -bi "myedvault-client-test-report.json" | sed -n 's/.*charset=//p') -t UTF-8 "myedvault-client-test-report.json" -o "myedvault-client-test-report.json"

npx marge myedvault-client-test-report.json
# yarn marge myedvault-client-test-report.json

# Create folder that will house the final test result for viewing on the browser...
FOLDER_NAME=$(date "+%d-%m-%y--%H-%M-%S")
echo "$FOLDER_NAME"
sudo mkdir /var/myedvault-client-test-report/$FOLDER_NAME

# Add the test report link to home.html
sudo echo "<div><a href='https://test.saas.crest-learn.com/files/myedvault-client-test-report/"$FOLDER_NAME"/'>$FOLDER_NAME</a></div>" >> /var/myedvault-client-test-report/home.html

# Offload test report to report folder
sudo cp -rf mochawesome-report/* /var/myedvault-client-test-report/$FOLDER_NAME

# Change file permissions group to www-data
sudo chown -R www-data:www-data /var/myedvault-client-test-report/$FOLDER_NAME/*

# Email subject and Test Report
SUBJECT="myedvault cyress test report"
BODY_HTML="<html><body>Hi! Please click here to view the test report: https://test.saas.crest-learn.com/files/myedvault-client-test-report/$FOLDER_NAME/myedvault-client-test-report.html</body></html>"
BODY_TEXT="Hi! Please click here to view the test report: https://test.saas.crest-learn.com/files/myedvault-client-test-report/$FOLDER_NAME/myedvault-client-test-report.html"

# Send Email using AWS SES 
aws ses send-email \
    --region "$AWS_REGION" \
    --from "$SENDER" \
    --destination "ToAddresses=$recepients" \
    --message "Subject={Data=$SUBJECT. Charset=utf8}, Body={Text={Data=$BODY_TEXT, Charset=utf8}, Html={Data=$BODY_HTML, Charset=utf8}}"


#echo "Hi! Please click here to view the test report: https://test.saas.crest-learn.com/files/myedvault-client-test-report/$FOLDER_NAME/myedvault-client-test-report.html" | mail -s "myedvault-client Test Report" $recepients

echo "Test Complete"