Feature: Learn the countries of Europe
  As a person who wants to learn the flags of the world
  I want to find every European country in Learn
  So that I can learn the flags and key facts of the whole continent

  Scenario: The European countries follow the first three in alphabetical order
    Given I am learning "Ghana"
    When I press the next arrow until I have seen every country
    Then I see these names, in order:
      | Albania                |
      | Andorra                |
      | Austria                |
      | Belarus                |
      | Belgium                |
      | Bosnia and Herzegovina |
      | Bulgaria               |
      | Croatia                |
      | Cyprus                 |
      | Czechia                |
      | Denmark                |
      | Estonia                |
      | Finland                |
      | France                 |
      | Germany                |
      | Greece                 |
      | Hungary                |
      | Iceland                |
      | Ireland                |
      | Italy                  |
      | Latvia                 |
      | Liechtenstein          |
      | Lithuania              |
      | Luxembourg             |
      | Malta                  |
      | Moldova                |
      | Monaco                 |
      | Montenegro             |
      | Netherlands            |
      | North Macedonia        |
      | Norway                 |
      | Poland                 |
      | Portugal               |
      | Romania                |
      | Russia                 |
      | San Marino             |
      | Serbia                 |
      | Slovakia               |
      | Slovenia               |
      | Sweden                 |
      | Switzerland            |
      | Ukraine                |
      | United Kingdom         |
      | Vatican City           |
    And I have seen 47 different countries, with "Spain" only once

  Scenario: Every European country shows its continent
    Given I am learning "Ghana"
    When I press the next arrow until I have seen every country from "Albania" to "Vatican City"
    Then I see the continent "Europe" in each one, including "Cyprus" and "Russia"

  Scenario Outline: Each European country shows its flag, capital and population
    Given I am on the home page
    When I am learning "<name>"
    Then I see the flag of "<name>"
    And I see the capital "<capital>"
    And I see the population "<population>"
    And I see the population source "<source>"

    Examples:
      | name                   | capital            | population  | source        |
      | Albania                | Tirana             | 2,402,113   | 2023 census   |
      | Andorra                | Andorra la Vella   | 90,021      | 2026 estimate |
      | Austria                | Vienna             | 8,969,068   | 2021 census   |
      | Belarus                | Minsk              | 9,413,446   | 2019 census   |
      | Belgium                | Brussels           | 11,521,238  | 2021 census   |
      | Bosnia and Herzegovina | Sarajevo           | 3,531,159   | 2013 census   |
      | Bulgaria               | Sofia              | 6,519,789   | 2021 census   |
      | Croatia                | Zagreb             | 3,871,833   | 2021 census   |
      | Cyprus                 | Nicosia            | 923,381     | 2021 census   |
      | Czechia                | Prague             | 10,524,167  | 2021 census   |
      | Denmark                | Copenhagen         | 5,840,045   | 2021 census   |
      | Estonia                | Tallinn            | 1,331,824   | 2021 census   |
      | Finland                | Helsinki           | 5,533,793   | 2020 census   |
      | France                 | Paris              | 68,094,000  | 2023 census   |
      | Germany                | Berlin             | 82,719,540  | 2022 census   |
      | Greece                 | Athens             | 10,482,487  | 2021 census   |
      | Hungary                | Budapest           | 9,603,634   | 2022 census   |
      | Iceland                | Reykjavík          | 359,122     | 2021 census   |
      | Ireland                | Dublin             | 5,149,139   | 2022 census   |
      | Italy                  | Rome               | 59,030,133  | 2021 census   |
      | Latvia                 | Riga               | 1,893,223   | 2021 census   |
      | Liechtenstein          | Vaduz              | 39,055      | 2020 census   |
      | Lithuania              | Vilnius            | 2,810,761   | 2021 census   |
      | Luxembourg             | Luxembourg City    | 643,941     | 2021 census   |
      | Malta                  | Valletta           | 588,254     | 2025 census   |
      | Moldova                | Chișinău           | 2,409,207   | 2024 census   |
      | Monaco                 | Monaco             | 38,857      | 2025 census   |
      | Montenegro             | Podgorica          | 623,633     | 2023 census   |
      | Netherlands            | Amsterdam          | 17,475,415  | 2021 census   |
      | North Macedonia        | Skopje             | 1,836,713   | 2021 census   |
      | Norway                 | Oslo               | 5,391,369   | 2021 census   |
      | Poland                 | Warsaw             | 38,036,118  | 2021 census   |
      | Portugal               | Lisbon             | 10,343,066  | 2021 census   |
      | Romania                | Bucharest          | 19,053,815  | 2021 census   |
      | Russia                 | Moscow             | 144,699,673 | 2021 census   |
      | San Marino             | City of San Marino | 33,605      | 2026 estimate |
      | Serbia                 | Belgrade           | 6,647,003   | 2022 census   |
      | Slovakia               | Bratislava         | 5,449,270   | 2021 census   |
      | Slovenia               | Ljubljana          | 2,108,977   | 2021 census   |
      | Sweden                 | Stockholm          | 10,452,326  | 2021 census   |
      | Switzerland            | Bern               | 8,670,300   | 2020 census   |
      | Ukraine                | Kyiv               | 48,457,102  | 2001 census   |
      | United Kingdom         | London             | 66,912,637  | 2021 census   |
      | Vatican City           | Vatican City       | 882         | 2024 estimate |

  Scenario Outline: Each European country shows its languages, main religion and currency
    Given I am on the home page
    When I am learning "<name>"
    Then I see the language "<language>"
    And I see the main religion "<religion>"
    And I see the currency "<currency>"

    Examples:
      | name                   | language                         | religion          | currency                |
      | Albania                | Albanian                         | Islam             | Albanian lek (ALL)      |
      | Andorra                | Catalan                          | Catholicism       | Euro (EUR)              |
      | Austria                | German                           | Catholicism       | Euro (EUR)              |
      | Belarus                | Belarusian, Russian              | Eastern Orthodoxy | Belarusian ruble (BYN)  |
      | Belgium                | Dutch, French, German            | Christianity      | Euro (EUR)              |
      | Bosnia and Herzegovina | Bosnian, Croatian, Serbian       | Islam             | Convertible mark (BAM)  |
      | Bulgaria               | Bulgarian                        | Eastern Orthodoxy | Euro (EUR)              |
      | Croatia                | Croatian                         | Catholicism       | Euro (EUR)              |
      | Cyprus                 | Greek, Turkish                   | Eastern Orthodoxy | Euro (EUR)              |
      | Czechia                | Czech                            | Christianity      | Czech koruna (CZK)      |
      | Denmark                | Danish                           | Lutheranism       | Danish krone (DKK)      |
      | Estonia                | Estonian                         | Christianity      | Euro (EUR)              |
      | Finland                | Finnish, Swedish                 | Lutheranism       | Euro (EUR)              |
      | France                 | French                           | Christianity      | Euro (EUR)              |
      | Germany                | German                           | Christianity      | Euro (EUR)              |
      | Greece                 | Greek                            | Eastern Orthodoxy | Euro (EUR)              |
      | Hungary                | Hungarian                        | Christianity      | Hungarian forint (HUF)  |
      | Iceland                | Icelandic                        | Lutheranism       | Icelandic króna (ISK)   |
      | Ireland                | Irish, English                   | Catholicism       | Euro (EUR)              |
      | Italy                  | Italian                          | Catholicism       | Euro (EUR)              |
      | Latvia                 | Latvian                          | Christianity      | Euro (EUR)              |
      | Liechtenstein          | German                           | Catholicism       | Swiss franc (CHF)       |
      | Lithuania              | Lithuanian                       | Catholicism       | Euro (EUR)              |
      | Luxembourg             | Luxembourgish, French, German    | Christianity      | Euro (EUR)              |
      | Malta                  | Maltese, English                 | Catholicism       | Euro (EUR)              |
      | Moldova                | Romanian                         | Eastern Orthodoxy | Moldovan leu (MDL)      |
      | Monaco                 | French                           | Catholicism       | Euro (EUR)              |
      | Montenegro             | Montenegrin                      | Eastern Orthodoxy | Euro (EUR)              |
      | Netherlands            | Dutch                            | Christianity      | Euro (EUR)              |
      | North Macedonia        | Macedonian, Albanian             | Christianity      | Macedonian denar (MKD)  |
      | Norway                 | Norwegian                        | Lutheranism       | Norwegian krone (NOK)   |
      | Poland                 | Polish                           | Catholicism       | Polish złoty (PLN)      |
      | Portugal               | Portuguese                       | Catholicism       | Euro (EUR)              |
      | Romania                | Romanian                         | Eastern Orthodoxy | Romanian leu (RON)      |
      | Russia                 | Russian                          | Eastern Orthodoxy | Russian ruble (RUB)     |
      | San Marino             | Italian                          | Catholicism       | Euro (EUR)              |
      | Serbia                 | Serbian                          | Eastern Orthodoxy | Serbian dinar (RSD)     |
      | Slovakia               | Slovak                           | Catholicism       | Euro (EUR)              |
      | Slovenia               | Slovene                          | Catholicism       | Euro (EUR)              |
      | Sweden                 | Swedish                          | Lutheranism       | Swedish krona (SEK)     |
      | Switzerland            | German, French, Italian, Romansh | Christianity      | Swiss franc (CHF)       |
      | Ukraine                | Ukrainian                        | Eastern Orthodoxy | Ukrainian hryvnia (UAH) |
      | United Kingdom         | English                          | Christianity      | Pound sterling (GBP)    |
      | Vatican City           | Italian                          | Catholicism       | Euro (EUR)              |

  Scenario Outline: Each European country shows its HDI and GDP per capita with their years
    Given I am on the home page
    When I am learning "<name>"
    Then I see the HDI "<hdi>" with the year "<hdi year>"
    And I see the GDP per capita "<gdp>" with the year "<gdp year>"

    Examples:
      | name                   | hdi   | hdi year | gdp      | gdp year |
      | Albania                | 0.864 | 2025     | $12,986  | 2025     |
      | Andorra                | 0.923 | 2025     | $55,144  | 2025     |
      | Austria                | 0.926 | 2025     | $63,602  | 2025     |
      | Belarus                | 0.836 | 2025     | $10,283  | 2025     |
      | Belgium                | 0.956 | 2025     | $60,864  | 2025     |
      | Bosnia and Herzegovina | 0.822 | 2025     | $10,672  | 2025     |
      | Bulgaria               | 0.848 | 2025     | $20,431  | 2025     |
      | Croatia                | 0.893 | 2025     | $27,419  | 2025     |
      | Cyprus                 | 0.935 | 2025     | $43,880  | 2025     |
      | Czechia                | 0.910 | 2025     | $35,832  | 2025     |
      | Denmark                | 0.964 | 2025     | $78,372  | 2025     |
      | Estonia                | 0.904 | 2025     | $34,656  | 2025     |
      | Finland                | 0.950 | 2025     | $56,411  | 2025     |
      | France                 | 0.924 | 2025     | $48,985  | 2025     |
      | Germany                | 0.963 | 2025     | $61,283  | 2025     |
      | Greece                 | 0.917 | 2025     | $27,064  | 2025     |
      | Hungary                | 0.878 | 2025     | $25,908  | 2025     |
      | Iceland                | 0.975 | 2025     | $98,168  | 2025     |
      | Ireland                | 0.956 | 2025     | $124,328 | 2025     |
      | Italy                  | 0.921 | 2025     | $43,422  | 2025     |
      | Latvia                 | 0.887 | 2025     | $26,623  | 2025     |
      | Liechtenstein          | 0.937 | 2025     | $220,162 | 2024     |
      | Lithuania              | 0.895 | 2025     | $33,289  | 2025     |
      | Luxembourg             | 0.938 | 2025     | $147,360 | 2025     |
      | Malta                  | 0.936 | 2025     | $47,998  | 2025     |
      | Moldova                | 0.810 | 2025     | $8,562   | 2025     |
      | Montenegro             | 0.872 | 2025     | $14,995  | 2025     |
      | Netherlands            | 0.960 | 2025     | $73,131  | 2025     |
      | North Macedonia        | 0.826 | 2025     | $11,108  | 2025     |
      | Norway                 | 0.973 | 2025     | $94,594  | 2025     |
      | Poland                 | 0.918 | 2025     | $28,592  | 2025     |
      | Portugal               | 0.892 | 2025     | $30,568  | 2025     |
      | Romania                | 0.847 | 2025     | $22,671  | 2025     |
      | Russia                 | 0.853 | 2025     | $17,547  | 2025     |
      | San Marino             | 0.893 | 2025     | $59,871  | 2023     |
      | Serbia                 | 0.842 | 2025     | $15,504  | 2025     |
      | Slovakia               | 0.889 | 2025     | $28,540  | 2025     |
      | Slovenia               | 0.936 | 2025     | $37,704  | 2025     |
      | Sweden                 | 0.962 | 2025     | $63,845  | 2025     |
      | Switzerland            | 0.971 | 2025     | $114,829 | 2025     |
      | Ukraine                | 0.807 | 2025     | $5,866   | 2025     |
      | United Kingdom         | 0.948 | 2025     | $57,679  | 2025     |

  Scenario: A country without an HDI says so
    Given I am on the home page
    When I am learning "Monaco"
    Then I see the HDI "No data" without a year
    And I see the GDP per capita "$312,317" with the year "2025"

  Scenario: A country without an HDI or a GDP per capita says so
    Given I am on the home page
    When I am learning "Vatican City"
    Then I see the HDI "No data" without a year
    And I see the GDP per capita "No data" without a year

  Scenario: Years come back after a country without data
    Given I am learning "Vatican City"
    When I press the next arrow
    Then I see the name "Argentina"
    And I see the HDI "0.861" with the year "2025"
    And I see the GDP per capita "$14,944" with the year "2025"
