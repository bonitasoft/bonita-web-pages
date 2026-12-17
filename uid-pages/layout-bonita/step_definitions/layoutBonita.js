import { Given as given, Then as then, When as when } from "@badeball/cypress-cucumber-preprocessor";

const buildDir = Cypress.env('BUILD_DIR');
const url = `${buildDir}/resources/index.html`;

given('The resolution is set to mobile', () => {
    /* 766 instead of 767 because bootstrap issue with hidden-xs
    *  hidden-xs break point is <767 whereas it should be <768 */
    cy.viewport(766, 1000);
});

given('The URL target to the application {string}', () => {
    cy.intercept('GET', `${buildDir}/API/living/application*`, {
        fixture: 'json/app1.json'
    }).as('app1Route');
    cy.intercept('GET', `${buildDir}/API/living/application-menu/**`, {
        fixture: 'json/pageList.json'
    });
});

given('The URL target to bonita admin application', () => {
    cy.intercept('GET', `${buildDir}/API/living/application*`, {
        fixture: 'json/adminApp.json'
    }).as('app1Route');
});

given('The URL target to bonita super admin application', () => {
    cy.intercept('GET', `${buildDir}/API/living/application*`, {
        fixture: 'json/superAdminApp.json'
    }).as('app1Route');
});

given('The URL target to the application link {string}', () => {
    cy.intercept('GET', `${buildDir}/API/living/application*`, {
        fixture: 'json/appLink1.json'
    }).as('app1Route');
    cy.intercept('GET', `${buildDir}/API/living/application-menu/**`, {
        fixture: 'json/pageList.json'
    });
});

given('The URL target to the application {string} with icon', () => {
    cy.intercept('GET', `${buildDir}/API/living/application*`, {
        fixture: 'json/app1WithIcon.json'
    }).as('app1Route');
    cy.intercept('GET', `${buildDir}/API/living/application-menu/**`, {
        fixture: 'json/pageList.json'
    });
});

given('A user is connected without sso', () => {
    cy.intercept('GET', `${buildDir}/API/system/session/*`, {
        fixture: 'json/session.json'
    });
});

given('A technical user is connected without sso', () => {
    cy.intercept('GET', `${buildDir}/API/system/session/*`, {
        fixture: 'json/sessionTechnicalUser.json'
    });
});

given('A user is connected with sso', () => {
    cy.intercept('GET', `${buildDir}/API/system/session/*`, {
        fixture: 'json/sessionWithSSO.json'
    });
});

given('A user is connected as guest', () => {
    cy.intercept('GET', `${buildDir}/API/system/session/*`, {
        fixture: 'json/sessionAsGuest.json'
    });
});

given('A user is connected as guest with sso', () => {
    cy.intercept('GET', `${buildDir}/API/system/session/*`, {
        fixture: 'json/sessionAsGuestWithSSO.json'
    });
});

given('The user has a first and last name defined', () => {
    cy.intercept('GET', `${buildDir}/API/identity/user/*`, {
        fixture: 'json/userFull.json'
    }).as('userRoute');
});

given('The user has the default icon', () => {
    cy.intercept('GET', `${buildDir}/API/identity/user/*`, {
        fixture: 'json/userDefaultImage.json'
    });
});

given('The user has a first, a last name, but no image defined', () => {
    cy.intercept('GET', `${buildDir}/API/identity/user/*`, {
        fixture: 'json/userNoImage.json'
    });
});

given('The user doesn\'t have a {string} info available', (unavailableInfo) => {
    switch (unavailableInfo) {
        case 'firstname' :
            cy.intercept('GET', `${buildDir}/API/identity/user/*`, {
                fixture: 'json/userNoFirstname.json'
            }).as('userNoFirstnameRoute');
            break;
        case 'lastname' :
            cy.intercept('GET', `${buildDir}/API/identity/user/*`, {
                fixture: 'json/userNoLastname.json'
            }).as('userNoLastnameRoute');
            break;
    }
});

given('I have languages available', () => {
    cy.intercept('GET', `${buildDir}/API/system/i18nlocale*`, {
        fixture: 'json/i18locale.json'
    });
});

given('Multiple applications are available for the user', () => {
    cy.intercept('GET', `${buildDir}/API/living/application?c=20&p=0&f=userId=4`, {
        fixture: 'json/appsList5.json'
    });
});

given('Multiple application links are available for the user', () => {
    cy.intercept('GET', `${buildDir}/API/living/application?c=20&p=0&f=userId=4`, {
        fixture: 'json/appLinksList5.json'
    });
});

given('35 applications are available for the user', () => {
    cy.intercept('GET', `${buildDir}/API/living/application?c=20&p=0&f=userId=4`, {
        fixture: 'json/appsList20.json'
    });
    cy.intercept('GET', `${buildDir}/API/living/application?c=10&p=2&f=userId=4`, {
        fixture: 'json/appsList10.json'
    });
    cy.intercept('GET', `${buildDir}/API/living/application?c=10&p=3&f=userId=4`, {
        fixture: 'json/appsList5.json'
    });
    cy.intercept('GET', `${buildDir}/API/living/application?c=10&p=4&f=userId=4`, {
        fixture: 'json/emptyResult.json'
    });
});

given('30 applications are available for the user', () => {
    cy.intercept('GET', `${buildDir}/API/living/application?c=20&p=0&f=userId=4`, {
        fixture: 'json/appsList20.json'
    });
    cy.intercept('GET', `${buildDir}/API/living/application?c=10&p=2&f=userId=4`, {
        fixture: 'json/appsList10.json'
    });
    cy.intercept('GET', `${buildDir}/API/living/application?c=10&p=3&f=userId=4`, {
        fixture: 'json/emptyResult.json'
    });
    cy.intercept('GET', `${buildDir}/API/living/application?c=20&p=0&f=userId=4&s=Bonita`, {
        fixture: 'json/appsList20.json'
    });
    cy.intercept('GET', `${buildDir}/API/living/application?c=10&p=2&f=userId=4&s=Bonita`, {
        fixture: 'json/appsList10.json'
    });
});

given('20 applications are available for the user', () => {
    cy.intercept('GET', `${buildDir}/API/living/application?c=20&p=0&f=userId=4`, {
        fixture: 'json/appsList20.json'
    });
    cy.intercept('GET', `${buildDir}/API/living/application?c=10&p=2&f=userId=4`, {
        fixture: 'json/emptyResult.json'
    });
});

given('The filter responses are defined', () => {
    // Use query object matchers to properly handle URL encoding of spaces and special characters
    cy.intercept({
        method: 'GET',
        pathname: `/${buildDir}/API/living/application`,
        query: {
            'c': '20',
            'p': '0',
            'f': 'userId=4',
            's': 'My first'
        }
    }, {
        fixture: 'json/filteredAppsListMyFirst.json'
    }).as('filteredAppsListMyFirstRoute');
    cy.intercept({
        method: 'GET',
        pathname: `/${buildDir}/API/living/application`,
        query: {
            'c': '20',
            'p': '0',
            'f': 'userId=4',
            's': 'app1'
        }
    }, {
        fixture: 'json/filteredAppsListapp1.json'
    }).as('filteredAppsListapp1Route');
    cy.intercept({
        method: 'GET',
        pathname: `/${buildDir}/API/living/application`,
        query: {
            'c': '20',
            'p': '0',
            'f': 'userId=4',
            's': '1.0.5'
        }
    }, {
        fixture: 'json/filteredAppsList105.json'
    }).as('filteredAppsList105Route');
    cy.intercept({
        method: 'GET',
        pathname: `/${buildDir}/API/living/application`,
        query: {
            'c': '20',
            'p': '0',
            'f': 'userId=4',
            's': '&Special'
        }
    }, {
        fixture: 'json/filteredAppsListSpecialCharacter.json'
    }).as('filteredAppsListSpecialCharacterRoute');
});

given('Incorrect name filter response is defined', () => {
    cy.intercept({
        method: 'GET',
        pathname: `/${buildDir}/API/living/application`,
        query: {
            'c': '20',
            'p': '0',
            'f': 'userId=4',
            's': 'Incorrect name'
        }
    }, {
        fixture: 'json/emptyResult.json'
    }).as('emptyResultRoute');
});

given('I have the application home page token defined', () => {
    cy.intercept('GET', `${buildDir}/API/living/application-page/107`, {
        fixture: 'json/homePage.json'
    }).as('homePageRoute');
});

given('Multiple applications are available for the user, some without access rights', () => {
    cy.intercept('GET', `${buildDir}/API/living/application?c=20&p=0&f=userId=4`, {
        fixture: 'json/appsListWithUnauthorizedApp.json'
    }).as('appsListWithUnauthorizedAppRoute');
});

given('The current language in BOS_Locale is {string}', (language) => {
    cy.setCookie('BOS_Locale', language);
});

given('Maintenance message is disabled', () => {
    cy.intercept('GET', `${buildDir}/API/system/maintenance`, {
        fixture: 'json/maintenanceMsgDisabled.json'
    });
});

given('Maintenance message is enabled', () => {
    cy.intercept('GET', `${buildDir}/API/system/maintenance`, {
        fixture: 'json/maintenanceMsgEnabled.json'
    });
});

given('Empty maintenance message is enabled', () => {
    cy.intercept('GET', `${buildDir}/API/system/maintenance`, {
        fixture: 'json/emptyMaintenanceMsgEnabled.json'
    });
});

given('A custom app base path is configured', () => {
    cy.intercept('GET', '**/bonita-app-base-path.json', {
        fixture: 'json/appBasePathConfig.json'
    });
});

given('The case counter limit response is defined for subscription edition', () => {
    cy.intercept('GET', `${buildDir}/API/system/information`, {
        fixture: 'json/caseLimitSubscription.json'
    });
});

given('The case counter limit response is defined for community edition', () => {
    cy.intercept('GET', `${buildDir}/API/system/information`, {
        fixture: 'json/caseLimitCommunity.json'
    });
});

when('I visit the index page', () => {
    cy.visit(url);
    cy.wait('@app1Route');
});

when('I visit the index page with a parameter {string} in the URL', (localeParamName) => {
    cy.visit(url + '?' + localeParamName + '=es');
    cy.wait('@app1Route');
});

when('I click the user name', () => {
    cy.get('.user-menu-name button').click();
});

when ('I click the user name in dropdown', () => {
    cy.get('.visible-xs > li > a').eq(0).click();
});

when('I select {string} in language picker', (languageSelected) => {
    switch (languageSelected) {
        case 'English':
            cy.get('.form-control').select('0');
            break;
        case 'Français':
            cy.get('.form-control').select('1');
            break;
        case 'Español':
            cy.get('.form-control').select('2');
            break;
        case '日本語':
            cy.get('.form-control').select('3');
            break;
    }
});

when('I press the button {string}', (buttonText) => {
    cy.get('button').contains(buttonText).click();
});

when('I click the burger', () => {
    cy.get('.navbar-toggle').click();
});

when('I click the app selection icon', () => {
    cy.get('.user-menu .glyphicon-th').click();
});

when('I click the app selection icon in dropdown', () => {
    cy.get('a > .glyphicon').click();
});

when('I filter the app selection by {string}', (filter) => {
    cy.get('pb-input .form-control').type(filter);
});

when('I erase the input field', () => {
    cy.get('pb-input .form-control').clear();
});

when('I click the close button', () => {
    cy.get('button').contains('Close').click();
});

when('I hover over the appName', () => {
    cy.get('.application-title a').eq(0).trigger('mouseover');
});

when('I click next to the current session modal', () => {
    cy.get('.modal.fade').click('right');
});

then( 'The application displayName is {string}', (appName) => {
    cy.get('pb-link > .text-left > .ng-binding').should('have.text', appName);
});

when('I click on the appName', () => {
    cy.get('.navbar-brand').click();
});

when("I click on Load more applications button", () => {
    cy.get('button').contains('Load more applications').click();
});

when("I wait for user API call", () => {
    checkUserRouteUntilItSucceeds();
});

function checkUserRouteUntilItSucceeds() {
    cy.wait('@userRoute').then((interception) => {
        if (interception.response.statusCode !== 200) {
            checkUserRouteUntilItSucceeds();
        }
    });
}

when('I click on {string} icon', (iconName) => {
    cy.get('.alert.alert-danger  button.close').click();
});

when('I click on close case count alert icon', (iconName) => {
    cy.get('.alert.alert-warning button.close').click();
});

then('The {string} page displayName is {string}', (pageNumber, pageName) => {
    switch (pageNumber) {
        case 'first' :
            cy.get('li.ng-scope > .ng-scope').eq(0).should('have.text', pageName);
            break;
        case 'second' :
            cy.get('li.ng-scope > .ng-scope').eq(1).should('have.text', pageName);
            break;
    }
});

then('I see {string} as the user name', (userName) => {
    cy.get('.text-right > .ng-binding').should('have.text', userName);
});

then('The login link is displayed', () => {
    cy.get('.text-right > .ng-binding').should('have.text', 'Sign in');
});

then('The login link does not exist', () => {
    cy.contains('.user-menu-name', 'Sign in').should('not.exist');
});

then('I see {string} as the user menu icon', (userIcon) => {
    cy.get('.user-menu.image-circle img').should('have.attr', 'src', userIcon);
});

then('I see {string} as the user modal icon', (userIcon) => {
    cy.get('.modal-content .image-circle--large img').should('have.attr', 'src', userIcon);
});

then('I see default user icon as the user menu icon', () => {
    cy.get('.user-menu i.fa').should('exist');
});

then('I see default user icon as the user modal icon', () => {
    cy.get('.modal-content i.fa').should('exist');
});

then('I don\'t see {string} as the user name', (userName) => {
    cy.get('.user-menu-name button span').should('not.have.text', userName);
});

then('The username button does not exist', () => {
    cy.get('.user-menu-name button span').should('not.exist');
});

then('I see the app selection icon', () => {
    cy.get('.glyphicon-th').should('be.visible');
});

then('The application icon has the correct source', () => {
    cy.get('.resized-image img').should('have.attr', 'src', '../API/applicationIcon/1?t=1618565660762');
});

then('The default application icon has the correct source', () => {
    cy.get('img.img-responsive.ng-scope').should('have.attr','src', '../theme/images/logo.png');
});

then('The image is not displayed', () => {
    cy.get('img.img-responsive.ng-scope').should('not.be.visible');
});

then('The current session modal is visible', () => {
    cy.get('.modal', { timeout: 10000 }).should('be.visible');
});

then('The user first and last name {string} are visible', (firstAndLastName) => {
    cy.get('pb-title > h4').eq(0).should('have.text', firstAndLastName)
});

then('The user name {string} is shown', (userName) => {
    cy.get('.user-details--break-all p').eq(0).should('have.text', userName);
});

then('The user email {string} is shown', (userEmail) => {
    cy.get('.user-details--break-all p').eq(1).should('have.text', userEmail);
});

then('The technical user email is hidden', () => {
    cy.contains('.user-details--break-all p', 'Email').should('not.exist');
});

then('The language select is visible', () => {
    cy.get('.form-control').should('be.visible');
});

then('The logout button is visible', () => {
    cy.get('.btn-danger').eq(0).should('have.text', 'Sign out');
});

then('The logout button has the correct url', () => {
    cy.get('.btn-danger').eq(0).should('have.attr', 'href').and('contains', 'logoutservice?locale=en&redirect=true');
});

then('The apply and close buttons are visible', () => {
    cy.get('button').contains('Apply').should('be.visible');
    cy.get('button').contains('Close').should('be.visible');
});

then('The logout button should not exist', () => {
    cy.get('.btn-danger').should('not.exist');
});

then('The apply button is disabled', () => {
    cy.get('button').contains('Apply').should('be.disabled');
});

then('The apply button is enabled', () => {
    cy.get('button').contains('Apply').should('not.be.disabled');
});

then('The language in BOS_Locale is {string}', (languageSelected) => {
    cy.getCookie('BOS_Locale').should('have.property', 'value', languageSelected);
});

then('The parameter {string} is not in the URL', (parameterName) => {
    cy.url().should('not.include', parameterName + '=');
});

then('The parameter {string} is in the URL', (parameterName) => {
    cy.url().should('include', parameterName + '=');
});

then('The current session modal is not visible', () => {
    cy.get('.modal').should('not.exist');
});

then('The burger shows correctly', () => {
    cy.get('.navbar-toggle > span').should((navbarToggleSpans) => {
        expect(navbarToggleSpans).to.have.length(3);
        for(var spanIndex = 0; spanIndex < navbarToggleSpans.length; spanIndex++) {
            expect(navbarToggleSpans.eq(spanIndex)).to.have.class('icon-bar');
        }
    });
});

then('I see the dropdown that opened', () => {
    cy.get('.navbar-nav').should('be.visible');
});

then('I don\'t see the dropdown', () => {
    cy.get('.navbar-nav').should('not.be.visible');
});

then('I see the page name dropdown', () => {
    cy.get('li.ng-scope > .ng-scope').should('be.visible');
});

then('The {string} page displayName in dropdown is {string}', (pageNumber, pageName) => {
    switch (pageNumber) {
        case 'first' :
            cy.get('.maxTitleWidth').eq(0).should('have.text', pageName);
            break;
        case 'second' :
            cy.get('.maxTitleWidth').eq(1).should('have.text', pageName);
            break;
    }
});

then('The application displayName is {string} and is shown in the navbar', (appName) => {
    cy.get('.navbar-brand').should('have.text', appName);
});

then('I see {string} as the user name in the dropdown menu', (userName) => {
    cy.get('.visible-xs > li > a').eq(0).should('have.text', userName);
});

then('The login link is displayed in the dropdown menu', () => {
    cy.get('.visible-xs > li > a').eq(0).should('have.text', 'Sign in');
});

then('I don\'t see {string} as the user name in the dropdown menu', (userName) => {
    cy.get('.visible-xs > li > a').eq(0).should('not.have.text', userName);
});

then('I see the app selection icon in the dropdown menu', () => {
    cy.get('a > .glyphicon').should('have.attr', 'class', 'glyphicon glyphicon-th');
});

then('The app selection modal is visible', () => {
    cy.get('.modal-content').should('be.visible');
});

then('I see my apps', () => {
    cy.get('.application-container').eq(0).within(() => {
        cy.get('.icon-container img').should('be.visible').should('have.attr', 'src', '../API/applicationIcon/15');
        cy.contains('.application-title a', 'My first app').should('have.attr', 'href', '/bonita/apps/app1/');
        cy.contains('1.0.5').should('be.visible');
    });
    cy.get('.application-container').eq(1).within(() => {
        cy.get('.icon-container img').should('be.visible').should('have.attr', 'src', '../theme/images/logo.png');
        cy.contains('.application-title span', 'My second app');
        cy.contains('.application-title a', 'My second app').should('have.attr', 'href', '/bonita/apps/app2/');
        cy.contains('1.0').should('be.visible');
    });
    cy.contains('h4', 'No applications to display').should('not.exist');
});

then('I see my app link', () => {
    assertAppLink('app');
});

then('I see my app link with base path {string}', (basePath) => {
    assertAppLink(basePath);
});

function assertAppLink(basePath) {
    cy.get('.application-container').eq(0).within(() => {
        cy.get('.icon-container img').should('be.visible').should('have.attr', 'src', '../API/applicationIcon/15');
        cy.contains('.application-title a', 'My first app link').should('have.attr', 'href', '/' + basePath + '/appLink1');
        cy.contains('1.0.5').should('be.visible');
    });
    cy.contains('h4', 'No applications to display').should('not.exist');
}

then ('I see only the filtered applications by {string} in desktop', (type)=> {
    var appNameSelectorForDestop = '.application-title a';
    switch (type) {
        case 'name':
            cy.wait('@filteredAppsListMyFirstRoute');
            cy.get(appNameSelectorForDestop).eq(0).should('be.visible').should('have.text', 'My first app');
            cy.get(appNameSelectorForDestop).eq(1).should('be.visible').should('have.text', 'My first app administrator');
            break;
        case 'token':
            cy.wait('@filteredAppsListapp1Route');
            cy.get(appNameSelectorForDestop).eq(0).should('be.visible').should('have.text', 'My first app');
            cy.get(appNameSelectorForDestop).eq(1).should('not.exist');
            break;
        case 'version':
            cy.wait('@filteredAppsList105Route');
            cy.get(appNameSelectorForDestop).eq(0).should('be.visible').should('have.text', 'My first app');
            cy.get(appNameSelectorForDestop).eq(1).should('not.exist');
            break;
        case 'special name':
            cy.wait('@filteredAppsListSpecialCharacterRoute');
            cy.contains('.application-title a span', '&Special #Character').should('exist');
            break;
    }
    cy.get(appNameSelectorForDestop).eq(2).should('not.exist');
});

then('The app selection modal is not visible', () => {
    cy.get('.modal-content').should('not.exist');
});

then('The app on-hover text should be {string}', (appHover) => {
    cy.get('.application-title span').eq(0).should('have.attr','title', appHover);
});

then('I see the filter dropdown', () => {
    cy.get('pb-select .form-control').should('be.visible');
});

then('I see only my user apps', () => {
    cy.get('.application-title a').eq(0).should('be.visible').should('have.text', 'My first app');
    cy.get('.application-title a').eq(1).should('be.visible').should('have.text', 'My second app');
    cy.get('.application-title a').eq(2).should('not.exist');
});

then('I see only my administrator apps', () => {
    cy.get('.application-title a').eq(0).should('be.visible').should('have.text', 'My app administrator');
    cy.get('.application-title a').eq(1).should('be.visible').should('have.text', 'My first app administrator');
    cy.get('.application-title a').eq(2).should('not.exist');
});

then('I don\'t see any apps', () => {
    cy.get('.application-title a').should('have.length', 0);
});

then('The no app is available text is {string}', (noAppMessage) => {
    cy.get('h4.text-center').should('have.text', noAppMessage);
});

then('The current application has the class {string}', (currentAppClass) => {
    cy.contains('.application-container', 'Current application').within(() => {
        cy.get('.application-card').should('have.class', currentAppClass);
    });
});

then('The other applications don\'t have the class {string}', (currentAppClass) => {
    cy.get('.application-card').not("." + currentAppClass).should('have.length', 4);
});

then('The favicon link should be set to {string}', (faviconURL) => {
    cy.get('link[rel=icon]').should('have.attr', 'href', faviconURL);
});

then('The app title should be set to {string}', (appName) => {
    cy.get('title').contains(appName);
});

then('I can see the application name as {string}', (appTitle) => {
    cy.get('.app-title a').should('have.text', appTitle);
});

then('Application name has {string} as application href', (homePageHref) => {
    cy.get('.app-title a').should('have.attr', 'href', homePageHref);
});

then('Application name has {string} as application href in mobile view', (homePageHref) => {
    cy.url().should('include', homePageHref);
});

then('I don\'t see the apps without access rights', () => {
    cy.get('.application-title p').contains('App without access rights').should('not.exist');
});

then('The current language is {string}', (language) => {
    switch (language) {
        case 'English':
            cy.get('select').should('have.value','0');
            break;
        case 'Français':
            cy.get('select').should('have.value','1');
            break;
        case 'Español':
            cy.get('select').should('have.value','2');
            break;
        case '日本語':
            cy.get('select').should('have.value','3');
            break;
    }
});

then('Page reloads', () => {
    //necessary when the page reloads to avoid modale opening failure
    cy.reload();
});

then("A list of {int} items is displayed", (nbrOfItems) => {
    cy.get('.application-container').should('have.length', nbrOfItems);
});

then("The load more applications button is disabled", () => {
    cy.get('button').contains('Load more applications').should('be.disabled');
});

then('Maintenance notification badge is {string}', (badgeState) => {
    switch (badgeState) {
        case 'shown':
            cy.get('.maintenance-notification-badge').should('exist');
            break;
        case 'hidden':
            cy.get('.maintenance-notification-badge').should('not.exist');
            break;
    }
});

then('Maintenance message is {string}', (msg) => {
    if(msg === 'hidden') {
        cy.get('.maintenance-scheduled-message').should('not.exist');
    } else {
        cy.get('.maintenance-scheduled-message').should('exist');
        cy.contains('.maintenance-scheduled-message > pb-title > h5', msg).should('be.visible');
    }
});

then('I see maintenance header alert is displayed correctly', () => {
    cy.get('.alert').should('be.visible');
    cy.get('.bonita-alert-title i.glyphicon').should('be.visible');
    cy.contains('.bonita-alert-title span', 'Scheduled Maintenance').should('be.visible');
    cy.contains('.alert p', 'maintenance msg').should('be.visible');
    cy.get('input.no-show-input').should('be.visible');
    cy.get('input.no-show-input').should('not.be.checked');
    cy.get('label.no-show-message').should('be.visible');
});

then('The maintenance alert is not visible', () => {
    cy.get('.alert.alert-danger').should('not.exist');
});

then('The case count alert is not visible', () => {
    cy.get('.alert.alert-warning').should('not.exist');
});

then('I see case counter limit alert is displayed correctly for subscription edition', () => {
    cy.get('.alert').should('be.visible');
    cy.get('.bonita-alert-title i.glyphicon').should('be.visible');
    cy.contains('.bonita-alert-title span', 'Case Counter Limit').should('be.visible');
    cy.get('.alert.alert-warning p').should('contain.text', 'You have started').and('contain.text', 'Your counter will be reset on').and('contain.text', 'please contact your Sales representative');
    cy.get('input.no-show-input').should('not.be.visible');
    cy.get('label.no-show-message').should('not.be.visible');
});

then('I see case counter limit alert is displayed correctly for community edition', () => {
    cy.get('.alert').should('be.visible');
    cy.get('.bonita-alert-title i.glyphicon').should('be.visible');
    cy.contains('.bonita-alert-title span', 'Case Counter Limit').should('be.visible');
    cy.get('.alert.alert-warning p').should('contain.text', 'You have started 93% of your allowed cases. If you need more volume, please consider subscribing to an Enterprise edition.');
    cy.get('input.no-show-input').should('not.be.visible');
    cy.get('label.no-show-message').should('not.be.visible');
});

// The layout listens to the messages posted by the pages hosted in its iframe.
// The tests dispatch the message event themselves to choose the sender's origin.
const anotherOrigin = 'http://another-website.example';

function dispatchMessage(win, origin, message) {
    win.dispatchEvent(new win.MessageEvent('message', { data: JSON.stringify(message), origin: origin }));
}

when('A window of another origin posts a success message with the target URL {string}', (targetUrl) => {
    cy.window().then((win) => {
        dispatchMessage(win, anotherOrigin, { message: 'success', targetUrlOnSuccess: targetUrl });
    });
});

when('A window of the same origin posts a success message with the target URL {string}', (targetUrl) => {
    cy.window().then((win) => {
        dispatchMessage(win, win.location.origin, { message: 'success', targetUrlOnSuccess: targetUrl });
    });
});

when('A window of the same origin posts a success message with a target URL on another website', () => {
    // The test answers the request itself: nothing is sent to the other website
    cy.intercept('GET', `${anotherOrigin}/landing.html*`, {
        body: '<html><body>Another website</body></html>',
        headers: { 'content-type': 'text/html' }
    }).as('anotherWebsitePage');
    cy.window().then((win) => {
        dispatchMessage(win, win.location.origin, { message: 'success', targetUrlOnSuccess: `${anotherOrigin}/landing.html` });
    });
});

when('A window of the same origin posts a success message for the action {string}', (action) => {
    cy.window().then((win) => {
        // A reload drops this marker: the reload check relies on it
        win.notReloadedYet = true;
        dispatchMessage(win, win.location.origin, { message: 'success', action: action });
    });
});

when('A window of another origin posts a replaceState message setting {string} to {string}', (name, value) => {
    cy.window().then((win) => {
        dispatchMessage(win, anotherOrigin, { message: 'replaceState', search: { [name]: value } });
    });
});

when('A window of the same origin posts a replaceState message setting {string} to {string}', (name, value) => {
    cy.window().then((win) => {
        dispatchMessage(win, win.location.origin, { message: 'replaceState', search: { [name]: value } });
    });
});

// Nothing must happen: give a navigation or a javascript URL that the layout
// may have started the time to run before checking that it did not.
then('The script of the target URL has not run', () => {
    cy.wait(500);
    cy.window().should((win) => {
        expect(win.injectedScriptRan).to.equal(undefined);
    });
});

then('The page has not navigated', () => {
    cy.wait(500);
    cy.url().should('match', /\/resources\/index\.html$/);
});

then('The layout navigates to the page of the other website', () => {
    cy.wait('@anotherWebsitePage');
});

then('The page has been reloaded', () => {
    cy.window().should((win) => {
        expect(win.notReloadedYet).to.equal(undefined);
    });
});

then('The URL parameter {string} is {string}', (name, value) => {
    cy.location('search').should((search) => {
        expect(new URLSearchParams(search).get(name)).to.equal(value);
    });
});

then('The URL has no parameter {string}', (name) => {
    cy.location('search').should((search) => {
        expect(new URLSearchParams(search).has(name)).to.equal(false);
    });
});
