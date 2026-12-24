Feature: Learn the countries of Asia
  As a person who wants to learn the flags of the world
  I want to find every Asian country in Learn
  So that I can learn the flags and key facts of the whole continent, from Afghanistan to Yemen

  Scenario: The Asian countries follow the African ones in alphabetical order
    Given I am learning "Zimbabwe"
    When I press the next arrow until I see "Australia"
    Then I see these names, in order:
      | Afghanistan          |
      | Armenia              |
      | Azerbaijan           |
      | Bahrain              |
      | Bangladesh           |
      | Bhutan               |
      | Brunei               |
      | Cambodia             |
      | China                |
      | East Timor           |
      | Georgia              |
      | India                |
      | Indonesia            |
      | Iran                 |
      | Iraq                 |
      | Israel               |
      | Japan                |
      | Jordan               |
      | Kazakhstan           |
      | Kuwait               |
      | Kyrgyzstan           |
      | Laos                 |
      | Lebanon              |
      | Malaysia             |
      | Maldives             |
      | Mongolia             |
      | Myanmar              |
      | Nepal                |
      | North Korea          |
      | Oman                 |
      | Pakistan             |
      | Palestine            |
      | Philippines          |
      | Qatar                |
      | Saudi Arabia         |
      | Singapore            |
      | South Korea          |
      | Sri Lanka            |
      | Syria                |
      | Tajikistan           |
      | Thailand             |
      | Turkey               |
      | Turkmenistan         |
      | United Arab Emirates |
      | Uzbekistan           |
      | Vietnam              |
      | Yemen                |

  Scenario: Every Asian country shows its continent
    Given I am learning "Zimbabwe"
    When I press the next arrow until I have seen every country from "Afghanistan" to "Yemen"
    Then I see the continent "Asia" in each one

  Scenario Outline: Each Asian country shows its flag, capital and population
    Given I am on the home page
    When I am learning "<name>"
    Then I see the flag of "<name>"
    And I see the capital "<capital>"
    And I see the population "<population>" with "<source>" below it

    Examples:
      | name                 | capital                   | population    | source        |
      | Afghanistan          | Kabul                     | 43,844,111    | 2025 estimate |
      | Armenia              | Yerevan                   | 2,932,731     | 2022 census   |
      | Azerbaijan           | Baku                      | 10,092,753    | 2019 census   |
      | Bahrain              | Manama                    | 1,501,635     | 2020 census   |
      | Bangladesh           | Dhaka                     | 169,828,911   | 2022 census   |
      | Bhutan               | Thimphu                   | 727,145       | 2017 census   |
      | Brunei               | Bandar Seri Begawan       | 440,715       | 2021 census   |
      | Cambodia             | Phnom Penh                | 15,552,211    | 2019 census   |
      | China                | Beijing                   | 1,411,778,724 | 2020 census   |
      | East Timor           | Dili                      | 1,341,737     | 2022 census   |
      | Georgia              | Tbilisi                   | 3,929,581     | 2024 census   |
      | India                | New Delhi                 | 1,210,854,977 | 2011 census   |
      | Indonesia            | Jakarta                   | 270,203,917   | 2020 census   |
      | Iran                 | Tehran                    | 79,926,270    | 2016 census   |
      | Iraq                 | Baghdad                   | 46,118,793    | 2024 census   |
      | Israel               | Jerusalem                 | 9,601,720     | 2022 census   |
      | Japan                | Tokyo                     | 123,049,524   | 2025 census   |
      | Jordan               | Amman                     | 9,531,712     | 2015 census   |
      | Kazakhstan           | Astana                    | 19,186,015    | 2021 census   |
      | Kuwait               | Kuwait City               | 4,385,717     | 2021 census   |
      | Kyrgyzstan           | Bishkek                   | 6,936,156     | 2022 census   |
      | Laos                 | Vientiane                 | 6,744,701     | 2025 census   |
      | Lebanon              | Beirut                    | 5,849,421     | 2025 estimate |
      | Malaysia             | Kuala Lumpur              | 32,447,385    | 2020 census   |
      | Maldives             | Malé                      | 515,132       | 2022 census   |
      | Mongolia             | Ulaanbaatar               | 3,296,866     | 2020 census   |
      | Myanmar              | Naypyidaw                 | 51,316,756    | 2024 census   |
      | Nepal                | Kathmandu                 | 29,164,578    | 2021 census   |
      | North Korea          | Pyongyang                 | 24,052,231    | 2008 census   |
      | Oman                 | Muscat                    | 4,471,148     | 2020 census   |
      | Pakistan             | Islamabad                 | 241,499,431   | 2023 census   |
      | Palestine            | East Jerusalem            | 4,781,248     | 2017 census   |
      | Philippines          | Manila                    | 112,729,484   | 2024 census   |
      | Qatar                | Doha                      | 2,846,118     | 2020 census   |
      | Saudi Arabia         | Riyadh                    | 32,175,224    | 2022 census   |
      | Singapore            | Singapore                 | 5,685,807     | 2020 census   |
      | South Korea          | Seoul                     | 51,817,499    | 2025 census   |
      | Sri Lanka            | Sri Jayawardenepura Kotte | 21,781,800    | 2024 census   |
      | Syria                | Damascus                  | 17,920,844    | 2004 census   |
      | Tajikistan           | Dushanbe                  | 9,657,005     | 2020 census   |
      | Thailand             | Bangkok                   | 65,981,659    | 2010 census   |
      | Turkey               | Ankara                    | 84,680,273    | 2021 census   |
      | Turkmenistan         | Ashgabat                  | 7,057,841     | 2022 census   |
      | United Arab Emirates | Abu Dhabi                 | 4,106,427     | 2005 census   |
      | Uzbekistan           | Tashkent                  | 39,047,321    | 2026 census   |
      | Vietnam              | Hanoi                     | 96,208,984    | 2019 census   |
      | Yemen                | Sanaa                     | 19,685,161    | 2004 census   |

  Scenario Outline: Each Asian country shows its languages, main religion and currency
    Given I am on the home page
    When I am learning "<name>"
    Then I see the language "<language>"
    And I see the main religion "<religion>"
    And I see the currency "<currency>"

    Examples:
      | name                 | language                                | religion           | currency                          |
      | Afghanistan          | Pashto, Dari                            | Islam              | Afghan afghani (AFN)              |
      | Armenia              | Armenian                                | Oriental Orthodoxy | Armenian dram (AMD)               |
      | Azerbaijan           | Azerbaijani                             | Islam              | Azerbaijani manat (AZN)           |
      | Bahrain              | Arabic                                  | Islam              | Bahraini dinar (BHD)              |
      | Bangladesh           | Bengali                                 | Islam              | Bangladeshi taka (BDT)            |
      | Bhutan               | Dzongkha                                | Buddhism           | Bhutanese ngultrum (BTN)          |
      | Brunei               | Malay                                   | Islam              | Brunei dollar (BND)               |
      | Cambodia             | Khmer                                   | Buddhism           | Cambodian riel (KHR)              |
      | China                | Mandarin Chinese                        | Buddhism           | Renminbi (CNY)                    |
      | East Timor           | Tetum, Portuguese                       | Catholicism        | United States dollar (USD)        |
      | Georgia              | Georgian                                | Eastern Orthodoxy  | Georgian lari (GEL)               |
      | India                | Hindi, English                          | Hinduism           | Indian rupee (INR)                |
      | Indonesia            | Indonesian                              | Islam              | Indonesian rupiah (IDR)           |
      | Iran                 | Persian                                 | Islam              | Iranian rial (IRR)                |
      | Iraq                 | Arabic, Kurdish                         | Islam              | Iraqi dinar (IQD)                 |
      | Israel               | Hebrew                                  | Judaism            | Israeli new shekel (ILS)          |
      | Japan                | Japanese                                | Buddhism           | Japanese yen (JPY)                |
      | Jordan               | Arabic                                  | Islam              | Jordanian dinar (JOD)             |
      | Kazakhstan           | Kazakh, Russian                         | Islam              | Kazakhstani tenge (KZT)           |
      | Kuwait               | Arabic                                  | Islam              | Kuwaiti dinar (KWD)               |
      | Kyrgyzstan           | Kyrgyz, Russian                         | Islam              | Kyrgyz som (KGS)                  |
      | Laos                 | Lao                                     | Buddhism           | Lao kip (LAK)                     |
      | Lebanon              | Arabic                                  | Islam              | Lebanese pound (LBP)              |
      | Malaysia             | Malay                                   | Islam              | Malaysian ringgit (MYR)           |
      | Maldives             | Dhivehi                                 | Islam              | Maldivian rufiyaa (MVR)           |
      | Mongolia             | Mongolian                               | Buddhism           | Mongolian tögrög (MNT)            |
      | Myanmar              | Burmese                                 | Buddhism           | Burmese kyat (MMK)                |
      | Nepal                | Nepali                                  | Hinduism           | Nepalese rupee (NPR)              |
      | North Korea          | Korean                                  | Chondoism          | North Korean won (KPW)            |
      | Oman                 | Arabic                                  | Islam              | Omani rial (OMR)                  |
      | Pakistan             | Urdu, English                           | Islam              | Pakistani rupee (PKR)             |
      | Palestine            | Arabic                                  | Islam              | Israeli new shekel (ILS)          |
      | Philippines          | Filipino, English                       | Catholicism        | Philippine peso (PHP)             |
      | Qatar                | Arabic                                  | Islam              | Qatari riyal (QAR)                |
      | Saudi Arabia         | Arabic                                  | Islam              | Saudi riyal (SAR)                 |
      | Singapore            | English, Malay, Mandarin Chinese, Tamil | Buddhism           | Singapore dollar (SGD)            |
      | South Korea          | Korean                                  | Christianity       | South Korean won (KRW)            |
      | Sri Lanka            | Sinhala, Tamil                          | Buddhism           | Sri Lankan rupee (LKR)            |
      | Syria                | Arabic                                  | Islam              | Syrian pound (SYP)                |
      | Tajikistan           | Tajik                                   | Islam              | Tajikistani somoni (TJS)          |
      | Thailand             | Thai                                    | Buddhism           | Thai baht (THB)                   |
      | Turkey               | Turkish                                 | Islam              | Turkish lira (TRY)                |
      | Turkmenistan         | Turkmen                                 | Islam              | Turkmenistan manat (TMT)          |
      | United Arab Emirates | Arabic                                  | Islam              | United Arab Emirates dirham (AED) |
      | Uzbekistan           | Uzbek                                   | Islam              | Uzbekistani sum (UZS)             |
      | Vietnam              | Vietnamese                              | Buddhism           | Vietnamese dong (VND)             |
      | Yemen                | Arabic                                  | Islam              | Yemeni rial (YER)                 |

  Scenario Outline: Each Asian country shows its HDI and GDP per capita with their years
    Given I am on the home page
    When I am learning "<name>"
    Then I see the HDI "<hdi>" with the year "<hdi year>"
    And I see the GDP per capita "<gdp>" with the year "<gdp year>"

    Examples:
      | name                 | hdi   | hdi year | gdp     | gdp year |
      | Afghanistan          | 0.502 | 2025     | $417    | 2024     |
      | Armenia              | 0.811 | 2025     | $9,495  | 2025     |
      | Azerbaijan           | 0.798 | 2025     | $7,413  | 2025     |
      | Bahrain              | 0.911 | 2025     | $30,541 | 2025     |
      | Bangladesh           | 0.681 | 2025     | $2,597  | 2025     |
      | Bhutan               | 0.710 | 2025     | $4,587  | 2025     |
      | Brunei               | 0.892 | 2025     | $32,160 | 2025     |
      | Cambodia             | 0.629 | 2025     | $2,872  | 2025     |
      | China                | 0.813 | 2025     | $13,862 | 2025     |
      | East Timor           | 0.664 | 2025     | $1,410  | 2025     |
      | Georgia              | 0.854 | 2025     | $10,045 | 2025     |
      | India                | 0.700 | 2025     | $2,670  | 2025     |
      | Indonesia            | 0.756 | 2025     | $5,060  | 2025     |
      | Iran                 | 0.804 | 2025     | $4,796  | 2025     |
      | Iraq                 | 0.696 | 2025     | $4,875  | 2025     |
      | Israel               | 0.912 | 2025     | $60,911 | 2025     |
      | Japan                | 0.930 | 2025     | $35,951 | 2025     |
      | Jordan               | 0.760 | 2025     | $5,348  | 2025     |
      | Kazakhstan           | 0.863 | 2025     | $14,696 | 2025     |
      | Kuwait               | 0.857 | 2025     | $32,312 | 2025     |
      | Kyrgyzstan           | 0.745 | 2025     | $3,081  | 2025     |
      | Laos                 | 0.616 | 2025     | $2,325  | 2025     |
      | Lebanon              | 0.739 | 2025     | $6,305  | 2025     |
      | Malaysia             | 0.819 | 2025     | $13,140 | 2025     |
      | Maldives             | 0.780 | 2025     | $14,617 | 2025     |
      | Mongolia             | 0.771 | 2025     | $7,101  | 2025     |
      | Myanmar              | 0.614 | 2025     | $1,541  | 2025     |
      | Nepal                | 0.633 | 2025     | $1,536  | 2025     |
      | Oman                 | 0.858 | 2025     | $19,970 | 2025     |
      | Pakistan             | 0.560 | 2025     | $1,601  | 2025     |
      | Palestine            | 0.688 | 2025     | $3,171  | 2025     |
      | Philippines          | 0.723 | 2025     | $4,171  | 2025     |
      | Qatar                | 0.898 | 2025     | $75,019 | 2025     |
      | Saudi Arabia         | 0.922 | 2025     | $34,445 | 2025     |
      | Singapore            | 0.949 | 2025     | $98,814 | 2025     |
      | South Korea          | 0.948 | 2025     | $36,408 | 2025     |
      | Sri Lanka            | 0.779 | 2025     | $5,002  | 2025     |
      | Syria                | 0.563 | 2025     | $1,057  | 2022     |
      | Tajikistan           | 0.735 | 2025     | $1,637  | 2025     |
      | Thailand             | 0.796 | 2025     | $8,056  | 2025     |
      | Turkey               | 0.864 | 2025     | $18,664 | 2025     |
      | Turkmenistan         | 0.761 | 2025     | $6,540  | 2025     |
      | United Arab Emirates | 0.950 | 2025     | $53,365 | 2025     |
      | Uzbekistan           | 0.766 | 2025     | $4,563  | 2025     |
      | Vietnam              | 0.769 | 2025     | $5,066  | 2025     |
      | Yemen                | 0.487 | 2025     | $634    | 2018     |

  Scenario: North Korea has no HDI or GDP per capita
    Given I am on the home page
    When I am learning "North Korea"
    Then I see the HDI "No data" and the GDP per capita "No data", without a year

  Scenario Outline: The back of each Asian card shows the country and its neighbours on a map
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then I see the map of "<name>" with the names of these neighbours: "<neighbours>"

    Examples:
      | name                 | neighbours                                                                                                                             |
      | Afghanistan          | China, Iran, Pakistan, Tajikistan, Turkmenistan, Uzbekistan                                                                            |
      | Armenia              | Azerbaijan, Georgia, Iran, Turkey                                                                                                      |
      | Azerbaijan           | Armenia, Georgia, Iran, Russia, Turkey                                                                                                 |
      | Bangladesh           | India, Myanmar                                                                                                                         |
      | Bhutan               | China, India                                                                                                                           |
      | Brunei               | Malaysia                                                                                                                               |
      | Cambodia             | Laos, Thailand, Vietnam                                                                                                                |
      | China                | Afghanistan, Bhutan, India, Kazakhstan, Kyrgyzstan, Laos, Mongolia, Myanmar, Nepal, North Korea, Pakistan, Russia, Tajikistan, Vietnam |
      | East Timor           | Indonesia                                                                                                                              |
      | Georgia              | Armenia, Azerbaijan, Russia, Turkey                                                                                                    |
      | India                | Bangladesh, Bhutan, China, Myanmar, Nepal, Pakistan                                                                                    |
      | Indonesia            | East Timor, Malaysia, Papua New Guinea                                                                                                 |
      | Iran                 | Afghanistan, Armenia, Azerbaijan, Iraq, Pakistan, Turkey, Turkmenistan                                                                 |
      | Iraq                 | Iran, Jordan, Kuwait, Saudi Arabia, Syria, Turkey                                                                                      |
      | Israel               | Egypt, Jordan, Lebanon, Palestine, Syria                                                                                               |
      | Jordan               | Iraq, Israel, Palestine, Saudi Arabia, Syria                                                                                           |
      | Kazakhstan           | China, Kyrgyzstan, Russia, Turkmenistan, Uzbekistan                                                                                    |
      | Kuwait               | Iraq, Saudi Arabia                                                                                                                     |
      | Kyrgyzstan           | China, Kazakhstan, Tajikistan, Uzbekistan                                                                                              |
      | Laos                 | Cambodia, China, Myanmar, Thailand, Vietnam                                                                                            |
      | Lebanon              | Israel, Syria                                                                                                                          |
      | Malaysia             | Brunei, Indonesia, Thailand                                                                                                            |
      | Mongolia             | China, Russia                                                                                                                          |
      | Myanmar              | Bangladesh, China, India, Laos, Thailand                                                                                               |
      | Nepal                | China, India                                                                                                                           |
      | North Korea          | China, Russia, South Korea                                                                                                             |
      | Oman                 | Saudi Arabia, United Arab Emirates, Yemen                                                                                              |
      | Pakistan             | Afghanistan, China, India, Iran                                                                                                        |
      | Palestine            | Egypt, Israel, Jordan                                                                                                                  |
      | Qatar                | Saudi Arabia                                                                                                                           |
      | Saudi Arabia         | Iraq, Jordan, Kuwait, Oman, Qatar, United Arab Emirates, Yemen                                                                         |
      | South Korea          | North Korea                                                                                                                            |
      | Syria                | Iraq, Israel, Jordan, Lebanon, Turkey                                                                                                  |
      | Tajikistan           | Afghanistan, China, Kyrgyzstan, Uzbekistan                                                                                             |
      | Thailand             | Cambodia, Laos, Malaysia, Myanmar                                                                                                      |
      | Turkey               | Armenia, Azerbaijan, Bulgaria, Georgia, Greece, Iran, Iraq, Syria                                                                      |
      | Turkmenistan         | Afghanistan, Iran, Kazakhstan, Uzbekistan                                                                                              |
      | United Arab Emirates | Oman, Saudi Arabia                                                                                                                     |
      | Uzbekistan           | Afghanistan, Kazakhstan, Kyrgyzstan, Tajikistan, Turkmenistan                                                                          |
      | Vietnam              | Cambodia, China, Laos                                                                                                                  |
      | Yemen                | Oman, Saudi Arabia                                                                                                                     |

  Scenario: A country without land borders is alone on its map
    Given I am on the home page
    When I am learning "Japan"
    And I tap the card
    Then I see its islands on the map, without the names of other countries
    And the same happens in "Bahrain", "Maldives", "Philippines", "Singapore" and "Sri Lanka"

  Scenario: Every neighbour of a country with many has its name
    Given I am on the home page
    When I am learning "China"
    And I tap the card
    Then I see the names of its fourteen neighbours on the map
    And no name covers another one

  Scenario: A leader without a free photo keeps the place of the photo
    Given I am on the home page
    When I am learning "Afghanistan"
    And I tap the card
    Then I see the name "Hibatullah Akhundzada" beside an empty square
    And the photo of "Hasan Akhund" is under that square

  Scenario Outline: The back of each Asian card shows who governs the country
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then I see the head of state "<head of state>"
    And I see the head of government "<head of government>"

    Examples:
      | name                 | head of state                                                    | head of government                               |
      | Afghanistan          | Supreme Leader Hibatullah Akhundzada                             | Prime Minister Hasan Akhund                      |
      | Armenia              | President Vahagn Khachaturyan                                    | Prime Minister Nikol Pashinyan                   |
      | Azerbaijan           | President Ilham Aliyev                                           | Prime Minister Ali Asadov                        |
      | Bahrain              | King Hamad bin Isa Al Khalifa                                    | Prime Minister Salman bin Hamad Al Khalifa       |
      | Bangladesh           | President Mirza Fakhrul Islam Alamgir                            | Prime Minister Tarique Rahman                    |
      | Bhutan               | King Jigme Khesar Namgyel Wangchuck                              | Prime Minister Tshering Tobgay                   |
      | Brunei               | none apart                                                       | Sultan Hassanal Bolkiah                          |
      | Cambodia             | King Norodom Sihamoni                                            | Prime Minister Hun Manet                         |
      | China                | President Xi Jinping                                             | Premier Li Qiang                                 |
      | East Timor           | President José Ramos-Horta                                       | Prime Minister Xanana Gusmão                     |
      | Georgia              | President Mikheil Kavelashvili                                   | Prime Minister Irakli Kobakhidze                 |
      | India                | President Droupadi Murmu                                         | Prime Minister Narendra Modi                     |
      | Indonesia            | none apart                                                       | President Prabowo Subianto                       |
      | Iran                 | Supreme Leader Mojtaba Khamenei                                  | President Masoud Pezeshkian                      |
      | Iraq                 | President Nizar Amidi                                            | Prime Minister Ali al-Zaidi                      |
      | Israel               | President Isaac Herzog                                           | Prime Minister Gadi Eisenkot                     |
      | Japan                | Emperor Naruhito                                                 | Prime Minister Sanae Takaichi                    |
      | Jordan               | King Abdullah II                                                 | Prime Minister Jafar Hassan                      |
      | Kazakhstan           | President Kassym-Jomart Tokayev                                  | Prime Minister Oljas Bektenov                    |
      | Kuwait               | Emir Mishal Al-Ahmad Al-Sabah                                    | Prime Minister Ahmad Al-Abdullah Al-Sabah        |
      | Kyrgyzstan           | none apart                                                       | President Sadyr Japarov                          |
      | Laos                 | President Thongloun Sisoulith                                    | Prime Minister Saleumxay Kommasith               |
      | Lebanon              | President Joseph Aoun                                            | Prime Minister Nawaf Salam                       |
      | Malaysia             | King Ibrahim Iskandar                                            | Prime Minister Anwar Ibrahim                     |
      | Maldives             | none apart                                                       | President Mohamed Muizzu                         |
      | Mongolia             | Acting President Sandagiin Byambatsogt                           | Prime Minister Nyam-Osoryn Uchral                |
      | Myanmar              | none apart                                                       | President Min Aung Hlaing                        |
      | Nepal                | President Ram Chandra Paudel                                     | Prime Minister Balen Shah                        |
      | North Korea          | President of the State Affairs Kim Jong Un                       | Premier Pak Thae-song                            |
      | Oman                 | none apart                                                       | Sultan Haitham bin Tariq                         |
      | Pakistan             | President Asif Ali Zardari                                       | Prime Minister Shehbaz Sharif                    |
      | Palestine            | President Mahmoud Abbas                                          | Prime Minister Mohammad Mustafa                  |
      | Philippines          | none apart                                                       | President Bongbong Marcos                        |
      | Qatar                | Emir Tamim bin Hamad Al Thani                                    | Prime Minister Mohammed bin Abdulrahman Al Thani |
      | Saudi Arabia         | King Salman                                                      | Prime Minister Mohammed bin Salman               |
      | Singapore            | President Tharman Shanmugaratnam                                 | Prime Minister Lawrence Wong                     |
      | South Korea          | none apart                                                       | President Lee Jae Myung                          |
      | Sri Lanka            | none apart                                                       | President Anura Kumara Dissanayake               |
      | Syria                | none apart                                                       | President Ahmed al-Sharaa                        |
      | Tajikistan           | President Emomali Rahmon                                         | Prime Minister Qohir Rasulzoda                   |
      | Thailand             | King Vajiralongkorn                                              | Prime Minister Anutin Charnvirakul               |
      | Turkey               | none apart                                                       | President Recep Tayyip Erdoğan                   |
      | Turkmenistan         | none apart                                                       | President Serdar Berdimuhamedow                  |
      | United Arab Emirates | President Mohamed bin Zayed Al Nahyan                            | Prime Minister Mohammed bin Rashid Al Maktoum    |
      | Uzbekistan           | President Shavkat Mirziyoyev                                     | Prime Minister Abdulla Aripov                    |
      | Vietnam              | President Tô Lâm                                                 | Prime Minister Lê Minh Hưng                      |
      | Yemen                | President of the Presidential Leadership Council Rashad al-Alimi | Prime Minister Shaya al-Zindani                  |

  Scenario Outline: The back of each Asian card shows its famous people
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then I see the sportsperson "<sportsperson>", the movie star "<movie star>" and the famous person "<famous person>"
    And I see no label for a role with nobody

    Examples:
      | name                 | sportsperson          | movie star              | famous person              |
      | Afghanistan          | Rashid Khan           | Leena Alam              | Khaled Hosseini            |
      | Armenia              | Henrikh Mkhitaryan    | Frunzik Mkrtchyan       | Charles Aznavour           |
      | Azerbaijan           | Rafael Aghayev        | Rasim Balayev           | Lotfi A. Zadeh             |
      | Bahrain              | Winfred Yavi          | nobody                  | Nabeel Rajab               |
      | Bangladesh           | Shakib Al Hasan       | Shakib Khan             | Muhammad Yunus             |
      | Bhutan               | Chencho Gyeltshen     | nobody                  | Khyentse Norbu             |
      | Brunei               | nobody                | nobody                  | Prince Abdul Mateen        |
      | Cambodia             | Sorn Seavmey          | Haing S. Ngor           | Rithy Panh                 |
      | China                | Yao Ming              | Jackie Chan             | Confucius                  |
      | East Timor           | nobody                | nobody                  | Nicolau Lobato             |
      | Georgia              | Khvicha Kvaratskhelia | Merab Ninidze           | Shota Rustaveli            |
      | India                | Sachin Tendulkar      | Shah Rukh Khan          | Mahatma Gandhi             |
      | Indonesia            | Susi Susanti          | Iko Uwais               | Sukarno                    |
      | Iran                 | Ali Daei              | Golshifteh Farahani     | Omar Khayyam               |
      | Iraq                 | Younis Mahmoud        | nobody                  | Zaha Hadid                 |
      | Israel               | Deni Avdija           | Gal Gadot               | Yitzhak Rabin              |
      | Japan                | Shohei Ohtani         | Ken Watanabe            | Hayao Miyazaki             |
      | Jordan               | Ahmad Abughaush       | Saba Mubarak            | Queen Rania                |
      | Kazakhstan           | Gennady Golovkin      | Samal Yeslyamova        | Abai Qunanbaiuly           |
      | Kuwait               | Fehaid Al-Deehani     | Abdulhussain Abdulredha | Sabah Al-Ahmad Al-Sabah    |
      | Kyrgyzstan           | Valentina Shevchenko  | Suimenkul Chokmorov     | Chinghiz Aitmatov          |
      | Laos                 | Billy Ketkeophomphone | nobody                  | Souphanouvong              |
      | Lebanon              | Rony Seikaly          | Nadine Labaki           | Kahlil Gibran              |
      | Malaysia             | Lee Chong Wei         | Michelle Yeoh           | Mahathir Mohamad           |
      | Maldives             | Ali Ashfaq            | nobody                  | Mohamed Nasheed            |
      | Mongolia             | Hakuhō Shō            | nobody                  | Genghis Khan               |
      | Myanmar              | Aung La Nsang         | nobody                  | Aung San Suu Kyi           |
      | Nepal                | Paras Khadka          | Rajesh Hamal            | Buddha                     |
      | North Korea          | Rim Jong-sim          | nobody                  | Kim Il Sung                |
      | Oman                 | Ali Al-Habsi          | nobody                  | Qaboos bin Said            |
      | Pakistan             | Wasim Akram           | Fawad Khan              | Malala Yousafzai           |
      | Palestine            | nobody                | Hiam Abbass             | Mahmoud Darwish            |
      | Philippines          | Manny Pacquiao        | Dolly de Leon           | José Rizal                 |
      | Qatar                | Mutaz Barshim         | nobody                  | Moza bint Nasser           |
      | Saudi Arabia         | Salem Al-Dawsari      | Ahd Kamel               | King Faisal                |
      | Singapore            | Joseph Schooling      | Fann Wong               | Lee Kuan Yew               |
      | South Korea          | Son Heung-min         | Lee Jung-jae            | Ban Ki-moon                |
      | Sri Lanka            | Kumar Sangakkara      | Jacqueline Fernandez    | Sirimavo Bandaranaike      |
      | Syria                | Omar Al Somah         | Ghassan Massoud         | Nizar Qabbani              |
      | Tajikistan           | Dilshod Nazarov       | nobody                  | Rudaki                     |
      | Thailand             | Ratchanok Intanon     | Tony Jaa                | Bhumibol Adulyadej         |
      | Turkey               | Arda Güler            | Haluk Bilginer          | Mustafa Kemal Atatürk      |
      | Turkmenistan         | nobody                | nobody                  | Magtymguly Pyragy          |
      | United Arab Emirates | Omar Abdulrahman      | nobody                  | Zayed bin Sultan Al Nahyan |
      | Uzbekistan           | Abdukodir Khusanov    | nobody                  | Avicenna                   |
      | Vietnam              | Hoàng Xuân Vinh       | Veronica Ngo            | Ho Chi Minh                |
      | Yemen                | nobody                | nobody                  | Tawakkol Karman            |

  Scenario Outline: Each Asian country shows its official languages by region
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then the key of the map of peoples by language says these lines: "<key>"

    Examples:
      | name                 | key                                                                                                                                      |
      | Afghanistan          | Pashto and Dari                                                                                                                          |
      | Armenia              | Armenian                                                                                                                                 |
      | Azerbaijan           | Azerbaijani                                                                                                                              |
      | Bahrain              | Arabic                                                                                                                                   |
      | Bangladesh           | Bengali                                                                                                                                  |
      | Bhutan               | Dzongkha                                                                                                                                 |
      | Brunei               | Malay                                                                                                                                    |
      | Cambodia             | Khmer                                                                                                                                    |
      | China                | Mandarin Chinese; Mandarin Chinese and Uyghur; Mandarin Chinese and Tibetan; Mandarin Chinese and Mongolian; Mandarin Chinese and Zhuang |
      | East Timor           | Tetum and Portuguese                                                                                                                     |
      | Georgia              | Georgian; Georgian and Abkhaz                                                                                                            |
      | India                | Hindi; Bengali; Telugu; Marathi; Tamil; Kannada; Gujarati; Other languages, such as Malayalam, Odia, Punjabi, Assamese and English       |
      | Indonesia            | Indonesian                                                                                                                               |
      | Iran                 | Persian                                                                                                                                  |
      | Iraq                 | Arabic; Kurdish and Arabic                                                                                                               |
      | Israel               | Hebrew                                                                                                                                   |
      | Japan                | Japanese                                                                                                                                 |
      | Jordan               | Arabic                                                                                                                                   |
      | Kazakhstan           | Kazakh and Russian                                                                                                                       |
      | Kuwait               | Arabic                                                                                                                                   |
      | Kyrgyzstan           | Kyrgyz and Russian                                                                                                                       |
      | Laos                 | Lao                                                                                                                                      |
      | Lebanon              | Arabic                                                                                                                                   |
      | Malaysia             | Malay; Malay and English                                                                                                                 |
      | Maldives             | Dhivehi                                                                                                                                  |
      | Mongolia             | Mongolian                                                                                                                                |
      | Myanmar              | Burmese                                                                                                                                  |
      | Nepal                | Nepali                                                                                                                                   |
      | North Korea          | Korean                                                                                                                                   |
      | Oman                 | Arabic                                                                                                                                   |
      | Pakistan             | Urdu and English; Urdu, English and Sindhi                                                                                               |
      | Palestine            | Arabic                                                                                                                                   |
      | Philippines          | Filipino and English                                                                                                                     |
      | Qatar                | Arabic                                                                                                                                   |
      | Saudi Arabia         | Arabic                                                                                                                                   |
      | Singapore            | English, Malay, Mandarin Chinese and Tamil                                                                                               |
      | South Korea          | Korean                                                                                                                                   |
      | Sri Lanka            | Sinhala and Tamil                                                                                                                        |
      | Syria                | Arabic                                                                                                                                   |
      | Tajikistan           | Tajik                                                                                                                                    |
      | Thailand             | Thai                                                                                                                                     |
      | Turkey               | Turkish                                                                                                                                  |
      | Turkmenistan         | Turkmen                                                                                                                                  |
      | United Arab Emirates | Arabic                                                                                                                                   |
      | Uzbekistan           | Uzbek; Uzbek and Karakalpak                                                                                                              |
      | Vietnam              | Vietnamese                                                                                                                               |
      | Yemen                | Arabic                                                                                                                                   |

  Scenario Outline: Each Asian country shows its religions by region
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then the key of the map of the main religion says these lines: "<key>"

    Examples:
      | name                 | key                                                                                                                                                                                                                                                                                                                                                                                                                                 |
      | Afghanistan          | Islam 99.9%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Armenia              | Oriental Orthodoxy 95.2%                                                                                                                                                                                                                                                                                                                                                                                                            |
      | Azerbaijan           | Islam 97.3%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Bahrain              | Islam 74%                                                                                                                                                                                                                                                                                                                                                                                                                           |
      | Bangladesh           | Islam 91%                                                                                                                                                                                                                                                                                                                                                                                                                           |
      | Bhutan               | Buddhism 74.7%                                                                                                                                                                                                                                                                                                                                                                                                                      |
      | Brunei               | Islam 82.1%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Cambodia             | Buddhism 96.5%                                                                                                                                                                                                                                                                                                                                                                                                                      |
      | China                | Buddhism 3.7%                                                                                                                                                                                                                                                                                                                                                                                                                       |
      | East Timor           | Catholicism 97.6%                                                                                                                                                                                                                                                                                                                                                                                                                   |
      | Georgia              | Eastern Orthodoxy 94.9%; Adjara and Kvemo Kartli: Eastern Orthodoxy 53.8%, Islam 42.4%; Samtskhe-Javakheti: Eastern Orthodoxy 45.6%, Oriental Orthodoxy 40.3%                                                                                                                                                                                                                                                                       |
      | India                | Hinduism 84.5%; Jammu and Kashmir, and Ladakh: Islam 68.3%, Hinduism 28.4%; Lakshadweep: Islam 96.6%; Punjab: Sikhism 57.7%, Hinduism 38.5%; Assam, Kerala and West Bengal: Hinduism 65.3%, Islam 28.4%; Andaman and Nicobar, Goa and Manipur: Hinduism 51.3%, Christianity 34.6%; Sikkim: Hinduism 57.8%, Buddhism 27.4%; Arunachal Pradesh: Christianity 30.3%, Hinduism 29%; Meghalaya, Mizoram and Nagaland: Christianity 81.2% |
      | Indonesia            | Islam 95.1%; Bali: Hinduism 86.4%; East Nusa Tenggara and Papua: Christianity 89.4%; North Sulawesi and West Papua: Christianity 65.8%, Islam 33.6%; Maluku, North Maluku, North Sumatra and West Kalimantan: Islam 64.6%, Christianity 32.4%                                                                                                                                                                                       |
      | Iran                 | Islam 99.4%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Iraq                 | Islam 97.4%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Israel               | Judaism 73.2%; Haifa, Jerusalem and Northern District: Judaism 56.7%, Islam 32%                                                                                                                                                                                                                                                                                                                                                     |
      | Japan                | Buddhism 46%                                                                                                                                                                                                                                                                                                                                                                                                                        |
      | Jordan               | Islam 97.1%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Kazakhstan           | Islam 76.9%; Akmola, East Kazakhstan, Karaganda and Pavlodar: Islam 55.4%, Christianity 34.6%; Kostanay and North Kazakhstan: Christianity 48.4%, Islam 37.6%                                                                                                                                                                                                                                                                       |
      | Kuwait               | Islam 74.6%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Kyrgyzstan           | Islam 91.7%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Laos                 | Buddhism 63.7%, Traditional religions 33.6%                                                                                                                                                                                                                                                                                                                                                                                         |
      | Lebanon              | Islam 53.3%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Malaysia             | Islam 81.9%; Islam 57.6%, Buddhism 26.8%; Sabah: Islam 69.7%, Christianity 24.7%; Sarawak: Christianity 50.5%, Islam 34.4%                                                                                                                                                                                                                                                                                                          |
      | Maldives             | Islam 98.7%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Mongolia             | Buddhism 51.7%; Bayan-Ölgii: Islam 88.7%                                                                                                                                                                                                                                                                                                                                                                                            |
      | Myanmar              | Buddhism 91.7%; Kachin and Kayah: Buddhism 60.4%, Christianity 34.8%; Chin: Christianity 85.4%; Rakhine: Buddhism 63.3%, Islam 35.1%                                                                                                                                                                                                                                                                                                |
      | Nepal                | Hinduism 81.2%                                                                                                                                                                                                                                                                                                                                                                                                                      |
      | North Korea          | Chondoism 13%                                                                                                                                                                                                                                                                                                                                                                                                                       |
      | Oman                 | Islam 95%                                                                                                                                                                                                                                                                                                                                                                                                                           |
      | Pakistan             | Islam 96.4%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Palestine            | Islam 98.9%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Philippines          | Catholicism 78.8%; Bangsamoro: Islam 90.9%                                                                                                                                                                                                                                                                                                                                                                                          |
      | Qatar                | Islam 65.2%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Saudi Arabia         | Islam 92.7%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Singapore            | Buddhism 31.1%                                                                                                                                                                                                                                                                                                                                                                                                                      |
      | South Korea          | Christianity 23.8%                                                                                                                                                                                                                                                                                                                                                                                                                  |
      | Sri Lanka            | Buddhism 83.3%; Gampaha and Puttalam: Buddhism 64.7%, Christianity 22.7%; Nuwara Eliya: Hinduism 52%, Buddhism 38.4%; Jaffna, Kilinochchi, Mullaitivu and Vavuniya: Hinduism 78.3%; Batticaloa: Hinduism 62.9%, Islam 27.1%; Ampara: Islam 45.7%, Buddhism 37.1%; Trincomalee: Islam 46.5%, Hinduism 24.4%; Mannar: Christianity 51.1%, Islam 27.4%                                                                                 |
      | Syria                | Islam 95.6%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Tajikistan           | Islam 98.9%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Thailand             | Buddhism 97%; Krabi, Phang Nga and Songkhla: Buddhism 73.2%, Islam 26.5%; Satun and Yala: Islam 72.9%, Buddhism 26.9%; Narathiwat and Pattani: Islam 85.2%                                                                                                                                                                                                                                                                          |
      | Turkey               | Islam 95%                                                                                                                                                                                                                                                                                                                                                                                                                           |
      | Turkmenistan         | Islam 94.3%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | United Arab Emirates | Islam 74.5%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Uzbekistan           | Islam 96.3%                                                                                                                                                                                                                                                                                                                                                                                                                         |
      | Vietnam              | Buddhism 13.3%                                                                                                                                                                                                                                                                                                                                                                                                                      |
      | Yemen                | Islam 99%                                                                                                                                                                                                                                                                                                                                                                                                                           |

  Scenario: The new religions have their own colours
    Given I am on the home page
    When I am learning "India"
    And I tap the card
    Then Punjab is striped in the colours of "Sikhism" and "Hinduism", with the stripes of Sikhism wider
    And Sikkim is striped in the colours of "Hinduism" and "Buddhism"
    And I can tell both colours of each stripe apart in the light and the dark theme

  Scenario: Two light colours in stripes have a line between them
    Given I am on the home page
    When I am learning "Myanmar"
    And I tap the card
    Then I see a line between the stripes of "Buddhism" and "Christianity" in Kachin and Kayah

  Scenario: The Asian countries are in Spanish
    Given I have chosen "Español"
    When I am learning "Japón"
    Then I see the continent "Asia"
    And I see the capital "Tokio"
    And I see the currency "Yen japonés (JPY)"
    When I am learning "Uzbekistán"
    And I tap the card
    Then I see the names "Afganistán", "Kazajistán", "Kirguistán", "Tayikistán" and "Turkmenistán" on the map

  Scenario: The search, the filter and the quiz include the Asian countries
    Given I am learning "Argentina"
    When I press the "Search" button
    Then I see the continent "Asia"
    When I type "kath"
    Then the only country I see is "Nepal"
    And the quiz can ask about the flag of "Nepal" too

  Scenario: The flag of Nepal keeps its shape
    Given I am on the home page
    When I am learning "Nepal"
    Then I see its two pennants whole, in the middle of the space of the flag

  Scenario: Long names fit on a small phone
    Given the window is 320 pixels wide
    When I am learning "United Arab Emirates"
    Then I see the whole name
    And nothing scrolls sideways
