//PW specific  locators   7

//  css   -  xpath

// selenium waits  - implicit, explicit waits  15 sec  - script failed
//PW  autowaits    - default waiting time 30 sec

// Why css  ?   -  Dom  page validate  - space, special character,  alphanumeric

// css-

// tg[attr = 'value']                =    img[title='Online Bus Tickets Booking']
// tg[attr^= 'start value']          =    img[title^='Online Bus']                - starts with
// tg[atrr$= 'end value']            =    img[title$='Bus Tickets Booking']       - end value
// tg[atrr* = 'value']               =    img[title*='Bus Tickets']                 - Includes


// -ancestor
// -parent
// -child
// -sibling


{/* <div>  - ancestor
        <ul>   -  parent tag
           #child tag
            <li></li>      preceding sibling - 0      following sibling-2
            <li></li>      preceding sibling - 1      following sibling-1
            <li></li>      preceding sibling - 2      following sibling-0

        </ul>
</div> */}


// parent To child
// parent element  > child element

// a[aria-label='Bus tickets']>img
// a[aria-label='Bus tickets']>img[title='Online Bus Tickets Booking']  - to make strong
// a[aria-label='Bus tickets']>span

//sibling
// li[type='one']+li    // it only locates the one sibling  [ immediate sibling]
// li[type='one']~li    //  it locates the all following sibling

// css cant go backward

// li[type='two']~li                // 1 of 1 [ cant able to locate the preceding sibling]  
// span[title='bus ticket']~img     -  not possile 

// ancestor to child 
// li[type='one']>a>img


// css  - tg[id='value']                    - # id-value
// input[id='nav-search-submit-button']    -  #nav-search-submit-button

// css  - tg[class='value']                 - .class-value   // not recommended


// ---------------------------------Xpath----------------------------------
// PW   - CSS -  xpath

//absolute xpath     -  /tagname[@attributename='attribute value']

//Relative xpath     - //tagname[@attributename='attribute value']

//  address    b1  --- b2  -- b3  -- b4  -- b5 (company)
//  address    -----------------------------b5 (company)

//absolute xpath  -  /html/body/div/div[2]/header/div/div/ul/li/a/img[@title='Online Bus Tickets Booking']

//relative xpath  -  //img[@title='Online Bus Tickets Booking']


//To locate using inner text

//  -  //TG[text()='value']     -    //h3[text()='Book trains for festivals'] 

//TG [starts-with(text(),'start value')]   -   //h3[starts-with(text(),'Book trains ')]
//TG [contains(text(),'any value')]         - //h3[contains(text(),'trains ')]

 //TG [ends-with(text(),'end value')]      -  //h3[ends-with(text(),'for festivals')]  - ends with not preferable


 //parent To child

// parent //TG[@attr='value']/child

 //a[@aria-label='Bus tickets']/img
 //a[@aria-label='Bus tickets']/img[@title='Online Bus Tickets Booking']  - To make strong


 //child  To Parent
 // child //TG[@attr='value']/parent:: parent[tagname] - //img[@title='Online Bus Tickets Booking']/parent::a
 

 //Following Sibling
//  sibling/following-sibling::[tagname][index]    -  //li[@type='one']/following-sibling::li[2]
//                                                  - //li[@type='promo']/following-sibling::li[2] 

//Preceding-sibling 
//  sibling/preceding-sibling::[tagname][index]    - //li[@type='two']/preceding-sibling::li
//                                               -//li[@type='promo']/preceding-sibling::li[2]

//To locate ancestor
//li[@type='promo']/ancestor::div[1]

// *   to get all
//li[@type='promo']/ancestor::*


//li[@type='one']/a/img   -  ancestor to child


//p[text()='Total Contacts']/following-sibling::h3

//span[contains(text(),'Deliver to')]