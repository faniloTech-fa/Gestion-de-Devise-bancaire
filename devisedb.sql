-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 08, 2025 at 05:00 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `devisedb`
--

-- --------------------------------------------------------

--
-- Table structure for table `devise`
--

CREATE TABLE `devise` (
  `id` int(11) NOT NULL,
  `codeISO` varchar(10) NOT NULL,
  `nom` varchar(11) NOT NULL,
  `symbole` varchar(5) DEFAULT NULL,
  `paysOuzone` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `devise`
--

INSERT INTO `devise` (`id`, `codeISO`, `nom`, `symbole`, `paysOuzone`) VALUES
(4, 'AED', 'UAE Dirham', 'AED', ''),
(5, 'AFN', 'Afghan Afgh', 'AFN', ''),
(6, 'ALL', 'Albanian Le', 'ALL', ''),
(7, 'AMD', 'Armenian Dr', 'AMD', ''),
(8, 'ANG', 'Netherlands', 'ANG', ''),
(9, 'AOA', 'Angolan Kwa', 'AOA', ''),
(10, 'ARS', 'Argentine P', 'ARS', 'Argentine'),
(11, 'AUD', 'Australian ', 'AUD', ''),
(12, 'AWG', 'Aruban Flor', 'AWG', ''),
(13, 'AZN', 'Azerbaijani', 'AZN', ''),
(14, 'BAM', 'Bosnia and ', 'BAM', ''),
(15, 'BBD', 'Barbados Do', 'BBD', ''),
(16, 'BDT', 'Bangladeshi', 'BDT', ''),
(17, 'BGN', 'Bulgarian L', 'BGN', ''),
(18, 'BHD', 'Bahraini Di', 'BHD', ''),
(19, 'BIF', 'Burundian F', 'BIF', ''),
(20, 'BMD', 'Bermudian D', 'BMD', ''),
(21, 'BND', 'Brunei Doll', 'BND', ''),
(22, 'BOB', 'Bolivian Bo', 'BOB', ''),
(23, 'BRL', 'Brazilian R', 'BRL', ''),
(24, 'BSD', 'Bahamian Do', 'BSD', ''),
(25, 'BTN', 'Bhutanese N', 'BTN', ''),
(26, 'BWP', 'Botswana Pu', 'BWP', ''),
(27, 'BYN', 'Belarusian ', 'BYN', ''),
(28, 'BZD', 'Belize Doll', 'BZD', ''),
(29, 'CAD', 'Canadian Do', 'CAD', ''),
(30, 'CDF', 'Congolese F', 'CDF', ''),
(31, 'CHF', 'Swiss Franc', 'CHF', ''),
(32, 'CLP', 'Chilean Pes', 'CLP', ''),
(33, 'CNY', 'Chinese Ren', 'CNY', ''),
(34, 'COP', 'Colombian P', 'COP', ''),
(35, 'CRC', 'Costa Rican', 'CRC', ''),
(36, 'CUP', 'Cuban Peso', 'CUP', ''),
(37, 'CVE', 'Cape Verdea', 'CVE', ''),
(38, 'CZK', 'Czech Korun', 'CZK', ''),
(39, 'DJF', 'Djiboutian ', 'DJF', ''),
(40, 'DKK', 'Danish Kron', 'DKK', ''),
(41, 'DOP', 'Dominican P', 'DOP', ''),
(42, 'DZD', 'Algerian Di', 'DZD', ''),
(43, 'EGP', 'Egyptian Po', 'EGP', ''),
(44, 'ERN', 'Eritrean Na', 'ERN', ''),
(45, 'ETB', 'Ethiopian B', 'ETB', ''),
(46, 'FJD', 'Fiji Dollar', 'FJD', ''),
(47, 'FKP', 'Falkland Is', 'FKP', ''),
(48, 'FOK', 'Faroese Kró', 'FOK', ''),
(49, 'GBP', 'Pound Sterl', 'GBP', ''),
(50, 'GEL', 'Georgian La', 'GEL', ''),
(51, 'GGP', 'Guernsey Po', 'GGP', ''),
(52, 'GHS', 'Ghanaian Ce', 'GHS', ''),
(53, 'GIP', 'Gibraltar P', 'GIP', ''),
(54, 'GMD', 'Gambian Dal', 'GMD', ''),
(55, 'GNF', 'Guinean Fra', 'GNF', ''),
(56, 'GTQ', 'Guatemalan ', 'GTQ', ''),
(57, 'GYD', 'Guyanese Do', 'GYD', ''),
(58, 'HKD', 'Hong Kong D', 'HKD', ''),
(59, 'HNL', 'Honduran Le', 'HNL', ''),
(60, 'HRK', 'Croatian Ku', 'HRK', ''),
(61, 'HTG', 'Haitian Gou', 'HTG', ''),
(62, 'HUF', 'Hungarian F', 'HUF', ''),
(63, 'IDR', 'Indonesian ', 'IDR', ''),
(64, 'ILS', 'Israeli New', 'ILS', ''),
(65, 'IMP', 'Manx Pound', 'IMP', ''),
(66, 'INR', 'Indian Rupe', 'INR', ''),
(67, 'IQD', 'Iraqi Dinar', 'IQD', ''),
(68, 'IRR', 'Iranian Ria', 'IRR', ''),
(69, 'ISK', 'Icelandic K', 'ISK', ''),
(70, 'JEP', 'Jersey Poun', 'JEP', ''),
(71, 'JMD', 'Jamaican Do', 'JMD', ''),
(72, 'JOD', 'Jordanian D', 'JOD', ''),
(73, 'JPY', 'Japanese Ye', 'JPY', ''),
(74, 'KES', 'Kenyan Shil', 'KES', ''),
(75, 'KGS', 'Kyrgyzstani', 'KGS', ''),
(76, 'KHR', 'Cambodian R', 'KHR', ''),
(77, 'KID', 'Kiribati Do', 'KID', ''),
(78, 'KMF', 'Comorian Fr', 'KMF', ''),
(79, 'KRW', 'South Korea', 'KRW', ''),
(80, 'KWD', 'Kuwaiti Din', 'KWD', ''),
(81, 'KYD', 'Cayman Isla', 'KYD', ''),
(82, 'KZT', 'Kazakhstani', 'KZT', ''),
(83, 'LAK', 'Lao Kip', 'LAK', ''),
(84, 'LBP', 'Lebanese Po', 'LBP', ''),
(85, 'LKR', 'Sri Lanka R', 'LKR', ''),
(86, 'LRD', 'Liberian Do', 'LRD', ''),
(87, 'LSL', 'Lesotho Lot', 'LSL', ''),
(88, 'LYD', 'Libyan Dina', 'LYD', ''),
(89, 'MAD', 'Moroccan Di', 'MAD', ''),
(90, 'MDL', 'Moldovan Le', 'MDL', ''),
(91, 'MGA', 'Malagasy Ar', 'MGA', ''),
(92, 'MKD', 'Macedonian ', 'MKD', ''),
(93, 'MMK', 'Burmese Kya', 'MMK', ''),
(94, 'MNT', 'Mongolian T', 'MNT', ''),
(95, 'MOP', 'Macanese Pa', 'MOP', ''),
(96, 'MRU', 'Mauritanian', 'MRU', ''),
(97, 'MUR', 'Mauritian R', 'MUR', ''),
(98, 'MVR', 'Maldivian R', 'MVR', ''),
(99, 'MWK', 'Malawian Kw', 'MWK', ''),
(100, 'MXN', 'Mexican Pes', 'MXN', ''),
(101, 'MYR', 'Malaysian R', 'MYR', ''),
(102, 'MZN', 'Mozambican ', 'MZN', ''),
(103, 'NAD', 'Namibian Do', 'NAD', ''),
(104, 'NGN', 'Nigerian Na', 'NGN', ''),
(105, 'NIO', 'Nicaraguan ', 'NIO', ''),
(106, 'NOK', 'Norwegian K', 'NOK', ''),
(107, 'NPR', 'Nepalese Ru', 'NPR', ''),
(108, 'NZD', 'New Zealand', 'NZD', ''),
(109, 'OMR', 'Omani Rial', 'OMR', ''),
(110, 'PAB', 'Panamanian ', 'PAB', ''),
(111, 'PEN', 'Peruvian So', 'PEN', ''),
(112, 'PGK', 'Papua New G', 'PGK', ''),
(113, 'PHP', 'Philippine ', 'PHP', ''),
(114, 'PKR', 'Pakistani R', 'PKR', ''),
(115, 'PLN', 'Polish Złot', 'PLN', ''),
(116, 'PYG', 'Paraguayan ', 'PYG', ''),
(117, 'QAR', 'Qatari Riya', 'QAR', ''),
(118, 'RON', 'Romanian Le', 'RON', ''),
(119, 'RSD', 'Serbian Din', 'RSD', ''),
(120, 'RUB', 'Russian Rub', 'RUB', ''),
(121, 'RWF', 'Rwandan Fra', 'RWF', ''),
(122, 'SAR', 'Saudi Riyal', 'SAR', ''),
(123, 'SBD', 'Solomon Isl', 'SBD', ''),
(124, 'SCR', 'Seychellois', 'SCR', ''),
(125, 'SDG', 'Sudanese Po', 'SDG', ''),
(126, 'SEK', 'Swedish Kro', 'SEK', ''),
(127, 'SGD', 'Singapore D', 'SGD', ''),
(128, 'SHP', 'Saint Helen', 'SHP', ''),
(129, 'SLE', 'Sierra Leon', 'SLE', ''),
(130, 'SLL', 'Sierra Leon', 'SLL', ''),
(131, 'SOS', 'Somali Shil', 'SOS', ''),
(132, 'SRD', 'Surinamese ', 'SRD', ''),
(133, 'SSP', 'South Sudan', 'SSP', ''),
(134, 'STN', 'São Tomé an', 'STN', ''),
(135, 'SYP', 'Syrian Poun', 'SYP', ''),
(136, 'SZL', 'Eswatini Li', 'SZL', ''),
(137, 'THB', 'Thai Baht', 'THB', ''),
(138, 'TJS', 'Tajikistani', 'TJS', ''),
(139, 'TMT', 'Turkmenista', 'TMT', ''),
(140, 'TND', 'Tunisian Di', 'TND', ''),
(141, 'TOP', 'Tongan Paʻa', 'TOP', ''),
(142, 'TRY', 'Turkish Lir', 'TRY', ''),
(143, 'TTD', 'Trinidad an', 'TTD', ''),
(144, 'TVD', 'Tuvaluan Do', 'TVD', ''),
(145, 'TWD', 'New Taiwan ', 'TWD', ''),
(146, 'TZS', 'Tanzanian S', 'TZS', ''),
(147, 'UAH', 'Ukrainian H', 'UAH', ''),
(148, 'UGX', 'Ugandan Shi', 'UGX', ''),
(149, 'USD', 'United Stat', 'USD', ''),
(150, 'UYU', 'Uruguayan P', 'UYU', ''),
(151, 'UZS', 'Uzbekistani', 'UZS', ''),
(152, 'VES', 'Venezuelan ', 'VES', ''),
(153, 'VND', 'Vietnamese ', 'VND', ''),
(154, 'VUV', 'Vanuatu Vat', 'VUV', ''),
(155, 'WST', 'Samoan Tālā', 'WST', ''),
(156, 'XAF', 'Central Afr', 'XAF', ''),
(157, 'XCD', 'East Caribb', 'XCD', ''),
(158, 'XCG', 'Caribbean G', 'XCG', ''),
(159, 'XDR', 'Special Dra', 'XDR', ''),
(160, 'XOF', 'West Africa', 'XOF', ''),
(161, 'XPF', 'CFP Franc', 'XPF', ''),
(162, 'YER', 'Yemeni Rial', 'YER', ''),
(163, 'ZAR', 'South Afric', 'ZAR', ''),
(164, 'ZMW', 'Zambian Kwa', 'ZMW', ''),
(165, 'ZWL', 'Zimbabwean ', 'ZWL', ''),
(166, 'EUR', 'Euro', 'EUR', '');

-- --------------------------------------------------------

--
-- Table structure for table `taux`
--

CREATE TABLE `taux` (
  `id` int(11) NOT NULL,
  `dateChange` date NOT NULL,
  `tauxAchat` int(11) NOT NULL,
  `tauxVente` int(11) NOT NULL,
  `deviseId` int(11) DEFAULT NULL,
  `nom` varchar(200) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `taux`
--

INSERT INTO `taux` (`id`, `dateChange`, `tauxAchat`, `tauxVente`, `deviseId`, `nom`) VALUES
(168, '2025-05-07', 4, 4, 4, 'AED'),
(169, '2025-05-07', 71, 71, 5, 'AFN'),
(170, '2025-05-07', 87, 87, 6, 'ALL'),
(171, '2025-05-07', 390, 390, 7, 'AMD'),
(172, '2025-05-07', 2, 2, 8, 'ANG'),
(173, '2025-05-07', 919, 919, 9, 'AOA'),
(174, '2025-05-07', 1204, 1204, 10, 'ARS'),
(175, '2025-05-07', 1, 2, 11, 'AUD'),
(176, '2025-05-07', 2, 2, 12, 'AWG'),
(177, '2025-05-07', 2, 2, 13, 'AZN'),
(178, '2025-05-07', 2, 2, 14, 'BAM'),
(179, '2025-05-07', 2, 2, 15, 'BBD'),
(180, '2025-05-07', 122, 122, 16, 'BDT'),
(181, '2025-05-07', 2, 2, 17, 'BGN'),
(182, '2025-05-07', 0, 0, 18, 'BHD'),
(183, '2025-05-07', 2955, 2955, 19, 'BIF'),
(184, '2025-05-07', 1, 1, 20, 'BMD'),
(185, '2025-05-07', 1, 1, 21, 'BND'),
(186, '2025-05-07', 7, 7, 22, 'BOB'),
(187, '2025-05-07', 6, 6, 23, 'BRL'),
(188, '2025-05-07', 1, 1, 24, 'BSD'),
(189, '2025-05-07', 84, 84, 25, 'BTN'),
(190, '2025-05-07', 14, 14, 26, 'BWP'),
(191, '2025-05-07', 3, 3, 27, 'BYN'),
(192, '2025-05-07', 2, 2, 28, 'BZD'),
(193, '2025-05-07', 1, 1, 29, 'CAD'),
(194, '2025-05-07', 2871, 2871, 30, 'CDF'),
(195, '2025-05-07', 1, 1, 31, 'CHF'),
(196, '2025-05-07', 942, 943, 32, 'CLP'),
(197, '2025-05-07', 7, 7, 33, 'CNY'),
(198, '2025-05-07', 4324, 4324, 34, 'COP'),
(199, '2025-05-07', 508, 508, 35, 'CRC'),
(200, '2025-05-07', 24, 24, 36, 'CUP'),
(201, '2025-05-07', 97, 97, 37, 'CVE'),
(202, '2025-05-07', 22, 22, 38, 'CZK'),
(203, '2025-05-07', 178, 178, 39, 'DJF'),
(204, '2025-05-07', 7, 7, 40, 'DKK'),
(205, '2025-05-07', 59, 59, 41, 'DOP'),
(206, '2025-05-07', 133, 133, 42, 'DZD'),
(207, '2025-05-07', 51, 51, 43, 'EGP'),
(208, '2025-05-07', 15, 15, 44, 'ERN'),
(209, '2025-05-07', 132, 132, 45, 'ETB'),
(210, '2025-05-07', 2, 2, 46, 'FJD'),
(211, '2025-05-07', 1, 1, 47, 'FKP'),
(212, '2025-05-07', 7, 7, 48, 'FOK'),
(213, '2025-05-07', 1, 1, 49, 'GBP'),
(214, '2025-05-07', 3, 3, 50, 'GEL'),
(215, '2025-05-07', 1, 1, 51, 'GGP'),
(216, '2025-05-07', 13, 14, 52, 'GHS'),
(217, '2025-05-07', 1, 1, 53, 'GIP'),
(218, '2025-05-07', 73, 73, 54, 'GMD'),
(219, '2025-05-07', 8704, 8704, 55, 'GNF'),
(220, '2025-05-07', 8, 8, 56, 'GTQ'),
(221, '2025-05-07', 209, 209, 57, 'GYD'),
(222, '2025-05-07', 8, 8, 58, 'HKD'),
(223, '2025-05-07', 26, 26, 59, 'HNL'),
(224, '2025-05-07', 7, 7, 60, 'HRK'),
(225, '2025-05-07', 131, 131, 61, 'HTG'),
(226, '2025-05-07', 357, 357, 62, 'HUF'),
(227, '2025-05-07', 16441, 16441, 63, 'IDR'),
(228, '2025-05-07', 4, 4, 64, 'ILS'),
(229, '2025-05-07', 1, 1, 65, 'IMP'),
(230, '2025-05-07', 84, 84, 66, 'INR'),
(231, '2025-05-07', 1310, 1310, 67, 'IQD'),
(232, '2025-05-07', 41999, 41999, 68, 'IRR'),
(233, '2025-05-07', 129, 130, 69, 'ISK'),
(234, '2025-05-07', 1, 1, 70, 'JEP'),
(235, '2025-05-07', 159, 159, 71, 'JMD'),
(236, '2025-05-07', 1, 1, 72, 'JOD'),
(237, '2025-05-07', 143, 143, 73, 'JPY'),
(238, '2025-05-07', 129, 129, 74, 'KES'),
(239, '2025-05-07', 87, 87, 75, 'KGS'),
(240, '2025-05-07', 4033, 4033, 76, 'KHR'),
(241, '2025-05-07', 1, 2, 77, 'KID'),
(242, '2025-05-07', 434, 434, 78, 'KMF'),
(243, '2025-05-07', 1379, 1379, 79, 'KRW'),
(244, '2025-05-07', 0, 0, 80, 'KWD'),
(245, '2025-05-07', 1, 1, 81, 'KYD'),
(246, '2025-05-07', 515, 515, 82, 'KZT'),
(247, '2025-05-07', 21878, 21878, 83, 'LAK'),
(248, '2025-05-07', 89500, 89500, 84, 'LBP'),
(249, '2025-05-07', 299, 299, 85, 'LKR'),
(250, '2025-05-07', 201, 201, 86, 'LRD'),
(251, '2025-05-07', 18, 18, 87, 'LSL'),
(252, '2025-05-07', 5, 6, 88, 'LYD'),
(253, '2025-05-07', 9, 9, 89, 'MAD'),
(254, '2025-05-07', 17, 17, 90, 'MDL'),
(255, '2025-05-07', 4435, 4436, 91, 'MGA'),
(256, '2025-05-07', 54, 54, 92, 'MKD'),
(257, '2025-05-07', 2108, 2108, 93, 'MMK'),
(258, '2025-05-07', 3551, 3551, 94, 'MNT'),
(259, '2025-05-07', 8, 8, 95, 'MOP'),
(260, '2025-05-07', 40, 40, 96, 'MRU'),
(261, '2025-05-07', 45, 45, 97, 'MUR'),
(262, '2025-05-07', 15, 15, 98, 'MVR'),
(263, '2025-05-07', 1743, 1743, 99, 'MWK'),
(264, '2025-05-07', 20, 20, 100, 'MXN'),
(265, '2025-05-07', 4, 4, 101, 'MYR'),
(266, '2025-05-07', 64, 64, 102, 'MZN'),
(267, '2025-05-07', 18, 18, 103, 'NAD'),
(268, '2025-05-07', 1601, 1601, 104, 'NGN'),
(269, '2025-05-07', 37, 37, 105, 'NIO'),
(270, '2025-05-07', 10, 10, 106, 'NOK'),
(271, '2025-05-07', 135, 135, 107, 'NPR'),
(272, '2025-05-07', 2, 2, 108, 'NZD'),
(273, '2025-05-07', 0, 0, 109, 'OMR'),
(274, '2025-05-07', 1, 1, 110, 'PAB'),
(275, '2025-05-07', 4, 4, 111, 'PEN'),
(276, '2025-05-07', 4, 4, 112, 'PGK'),
(277, '2025-05-07', 55, 56, 113, 'PHP'),
(278, '2025-05-07', 281, 281, 114, 'PKR'),
(279, '2025-05-07', 4, 4, 115, 'PLN'),
(280, '2025-05-07', 8075, 8075, 116, 'PYG'),
(281, '2025-05-07', 4, 4, 117, 'QAR'),
(282, '2025-05-07', 4, 5, 118, 'RON'),
(283, '2025-05-07', 103, 103, 119, 'RSD'),
(284, '2025-05-07', 81, 81, 120, 'RUB'),
(285, '2025-05-07', 1425, 1425, 121, 'RWF'),
(286, '2025-05-07', 4, 4, 122, 'SAR'),
(287, '2025-05-07', 9, 9, 123, 'SBD'),
(288, '2025-05-07', 15, 15, 124, 'SCR'),
(289, '2025-05-07', 449, 449, 125, 'SDG'),
(290, '2025-05-07', 10, 10, 126, 'SEK'),
(291, '2025-05-07', 1, 1, 127, 'SGD'),
(292, '2025-05-07', 1, 1, 128, 'SHP'),
(293, '2025-05-07', 23, 23, 129, 'SLE'),
(294, '2025-05-07', 22725, 22725, 130, 'SLL'),
(295, '2025-05-07', 572, 572, 131, 'SOS'),
(296, '2025-05-07', 37, 37, 132, 'SRD'),
(297, '2025-05-07', 4601, 4601, 133, 'SSP'),
(298, '2025-05-07', 22, 22, 134, 'STN'),
(299, '2025-05-07', 12933, 12933, 135, 'SYP'),
(300, '2025-05-07', 18, 18, 136, 'SZL'),
(301, '2025-05-07', 33, 33, 137, 'THB'),
(302, '2025-05-07', 11, 11, 138, 'TJS'),
(303, '2025-05-07', 3, 4, 139, 'TMT'),
(304, '2025-05-07', 3, 3, 140, 'TND'),
(305, '2025-05-07', 2, 2, 141, 'TOP'),
(306, '2025-05-07', 39, 39, 142, 'TRY'),
(307, '2025-05-07', 7, 7, 143, 'TTD'),
(308, '2025-05-07', 1, 2, 144, 'TVD'),
(309, '2025-05-07', 30, 30, 145, 'TWD'),
(310, '2025-05-07', 2678, 2678, 146, 'TZS'),
(311, '2025-05-07', 41, 42, 147, 'UAH'),
(312, '2025-05-07', 3657, 3658, 148, 'UGX'),
(313, '2025-05-07', 1, 1, 149, 'USD'),
(314, '2025-05-07', 42, 42, 150, 'UYU'),
(315, '2025-05-07', 12930, 12930, 151, 'UZS'),
(316, '2025-05-07', 91, 91, 152, 'VES'),
(317, '2025-05-07', 25994, 25994, 153, 'VND'),
(318, '2025-05-07', 121, 121, 154, 'VUV'),
(319, '2025-05-07', 3, 3, 155, 'WST'),
(320, '2025-05-07', 578, 579, 156, 'XAF'),
(321, '2025-05-07', 3, 3, 157, 'XCD'),
(322, '2025-05-07', 2, 2, 158, 'XCG'),
(323, '2025-05-07', 1, 1, 159, 'XDR'),
(324, '2025-05-07', 578, 579, 160, 'XOF'),
(325, '2025-05-07', 105, 105, 161, 'XPF'),
(326, '2025-05-07', 246, 246, 162, 'YER'),
(327, '2025-05-07', 18, 18, 163, 'ZAR'),
(328, '2025-05-07', 27, 27, 164, 'ZMW'),
(329, '2025-05-07', 7, 7, 165, 'ZWL'),
(330, '2025-05-07', 1, 1, 166, 'EUR'),
(331, '2025-05-08', 4, 4, 4, 'AED'),
(332, '2025-05-08', 71, 71, 5, 'AFN'),
(333, '2025-05-08', 86, 86, 6, 'ALL'),
(334, '2025-05-08', 389, 389, 7, 'AMD'),
(335, '2025-05-08', 2, 2, 8, 'ANG'),
(336, '2025-05-08', 920, 920, 9, 'AOA'),
(337, '2025-05-08', 1153, 1154, 10, 'ARS'),
(338, '2025-05-08', 1, 2, 11, 'AUD'),
(339, '2025-05-08', 2, 2, 12, 'AWG'),
(340, '2025-05-08', 2, 2, 13, 'AZN'),
(341, '2025-05-08', 2, 2, 14, 'BAM'),
(342, '2025-05-08', 2, 2, 15, 'BBD'),
(343, '2025-05-08', 122, 122, 16, 'BDT'),
(344, '2025-05-08', 2, 2, 17, 'BGN'),
(345, '2025-05-08', 0, 0, 18, 'BHD'),
(346, '2025-05-08', 2966, 2966, 19, 'BIF'),
(347, '2025-05-08', 1, 1, 20, 'BMD'),
(348, '2025-05-08', 1, 1, 21, 'BND'),
(349, '2025-05-08', 7, 7, 22, 'BOB'),
(350, '2025-05-08', 6, 6, 23, 'BRL'),
(351, '2025-05-08', 1, 1, 24, 'BSD'),
(352, '2025-05-08', 85, 85, 25, 'BTN'),
(353, '2025-05-08', 14, 14, 26, 'BWP'),
(354, '2025-05-08', 3, 3, 27, 'BYN'),
(355, '2025-05-08', 2, 2, 28, 'BZD'),
(356, '2025-05-08', 1, 1, 29, 'CAD'),
(357, '2025-05-08', 2886, 2886, 30, 'CDF'),
(358, '2025-05-08', 1, 1, 31, 'CHF'),
(359, '2025-05-08', 940, 940, 32, 'CLP'),
(360, '2025-05-08', 7, 7, 33, 'CNY'),
(361, '2025-05-08', 4312, 4312, 34, 'COP'),
(362, '2025-05-08', 506, 507, 35, 'CRC'),
(363, '2025-05-08', 24, 24, 36, 'CUP'),
(364, '2025-05-08', 97, 97, 37, 'CVE'),
(365, '2025-05-08', 22, 22, 38, 'CZK'),
(366, '2025-05-08', 178, 178, 39, 'DJF'),
(367, '2025-05-08', 7, 7, 40, 'DKK'),
(368, '2025-05-08', 59, 59, 41, 'DOP'),
(369, '2025-05-08', 133, 133, 42, 'DZD'),
(370, '2025-05-08', 51, 51, 43, 'EGP'),
(371, '2025-05-08', 15, 15, 44, 'ERN'),
(372, '2025-05-08', 134, 134, 45, 'ETB'),
(373, '2025-05-08', 2, 2, 46, 'FJD'),
(374, '2025-05-08', 1, 1, 47, 'FKP'),
(375, '2025-05-08', 7, 7, 48, 'FOK'),
(376, '2025-05-08', 1, 1, 49, 'GBP'),
(377, '2025-05-08', 3, 3, 50, 'GEL'),
(378, '2025-05-08', 1, 1, 51, 'GGP'),
(379, '2025-05-08', 13, 13, 52, 'GHS'),
(380, '2025-05-08', 1, 1, 53, 'GIP'),
(381, '2025-05-08', 73, 73, 54, 'GMD'),
(382, '2025-05-08', 8693, 8693, 55, 'GNF'),
(383, '2025-05-08', 8, 8, 56, 'GTQ'),
(384, '2025-05-08', 209, 209, 57, 'GYD'),
(385, '2025-05-08', 8, 8, 58, 'HKD'),
(386, '2025-05-08', 26, 26, 59, 'HNL'),
(387, '2025-05-08', 7, 7, 60, 'HRK'),
(388, '2025-05-08', 131, 131, 61, 'HTG'),
(389, '2025-05-08', 357, 357, 62, 'HUF'),
(390, '2025-05-08', 16555, 16555, 63, 'IDR'),
(391, '2025-05-08', 4, 4, 64, 'ILS'),
(392, '2025-05-08', 1, 1, 65, 'IMP'),
(393, '2025-05-08', 85, 85, 66, 'INR'),
(394, '2025-05-08', 1311, 1311, 67, 'IQD'),
(395, '2025-05-08', 41944, 41945, 68, 'IRR'),
(396, '2025-05-08', 129, 129, 69, 'ISK'),
(397, '2025-05-08', 1, 1, 70, 'JEP'),
(398, '2025-05-08', 159, 159, 71, 'JMD'),
(399, '2025-05-08', 1, 1, 72, 'JOD'),
(400, '2025-05-08', 143, 144, 73, 'JPY'),
(401, '2025-05-08', 129, 129, 74, 'KES'),
(402, '2025-05-08', 87, 87, 75, 'KGS'),
(403, '2025-05-08', 3998, 3998, 76, 'KHR'),
(404, '2025-05-08', 1, 2, 77, 'KID'),
(405, '2025-05-08', 434, 434, 78, 'KMF'),
(406, '2025-05-08', 1393, 1393, 79, 'KRW'),
(407, '2025-05-08', 0, 0, 80, 'KWD'),
(408, '2025-05-08', 1, 1, 81, 'KYD'),
(409, '2025-05-08', 515, 515, 82, 'KZT'),
(410, '2025-05-08', 21723, 21723, 83, 'LAK'),
(411, '2025-05-08', 89500, 89500, 84, 'LBP'),
(412, '2025-05-08', 299, 299, 85, 'LKR'),
(413, '2025-05-08', 200, 200, 86, 'LRD'),
(414, '2025-05-08', 18, 18, 87, 'LSL'),
(415, '2025-05-08', 5, 6, 88, 'LYD'),
(416, '2025-05-08', 9, 9, 89, 'MAD'),
(417, '2025-05-08', 17, 17, 90, 'MDL'),
(418, '2025-05-08', 4441, 4441, 91, 'MGA'),
(419, '2025-05-08', 54, 54, 92, 'MKD'),
(420, '2025-05-08', 2101, 2102, 93, 'MMK'),
(421, '2025-05-08', 3581, 3582, 94, 'MNT'),
(422, '2025-05-08', 8, 8, 95, 'MOP'),
(423, '2025-05-08', 40, 40, 96, 'MRU'),
(424, '2025-05-08', 45, 45, 97, 'MUR'),
(425, '2025-05-08', 15, 16, 98, 'MVR'),
(426, '2025-05-08', 1740, 1740, 99, 'MWK'),
(427, '2025-05-08', 20, 20, 100, 'MXN'),
(428, '2025-05-08', 4, 4, 101, 'MYR'),
(429, '2025-05-08', 64, 64, 102, 'MZN'),
(430, '2025-05-08', 18, 18, 103, 'NAD'),
(431, '2025-05-08', 1606, 1606, 104, 'NGN'),
(432, '2025-05-08', 37, 37, 105, 'NIO'),
(433, '2025-05-08', 10, 10, 106, 'NOK'),
(434, '2025-05-08', 136, 136, 107, 'NPR'),
(435, '2025-05-08', 2, 2, 108, 'NZD'),
(436, '2025-05-08', 0, 0, 109, 'OMR'),
(437, '2025-05-08', 1, 1, 110, 'PAB'),
(438, '2025-05-08', 4, 4, 111, 'PEN'),
(439, '2025-05-08', 4, 4, 112, 'PGK'),
(440, '2025-05-08', 55, 56, 113, 'PHP'),
(441, '2025-05-08', 281, 281, 114, 'PKR'),
(442, '2025-05-08', 4, 4, 115, 'PLN'),
(443, '2025-05-08', 8025, 8025, 116, 'PYG'),
(444, '2025-05-08', 4, 4, 117, 'QAR'),
(445, '2025-05-08', 4, 5, 118, 'RON'),
(446, '2025-05-08', 103, 103, 119, 'RSD'),
(447, '2025-05-08', 81, 81, 120, 'RUB'),
(448, '2025-05-08', 1449, 1449, 121, 'RWF'),
(449, '2025-05-08', 4, 4, 122, 'SAR'),
(450, '2025-05-08', 8, 9, 123, 'SBD'),
(451, '2025-05-08', 15, 15, 124, 'SCR'),
(452, '2025-05-08', 544, 545, 125, 'SDG'),
(453, '2025-05-08', 10, 10, 126, 'SEK'),
(454, '2025-05-08', 1, 1, 127, 'SGD'),
(455, '2025-05-08', 1, 1, 128, 'SHP'),
(456, '2025-05-08', 23, 23, 129, 'SLE'),
(457, '2025-05-08', 22778, 22778, 130, 'SLL'),
(458, '2025-05-08', 572, 572, 131, 'SOS'),
(459, '2025-05-08', 37, 37, 132, 'SRD'),
(460, '2025-05-08', 4539, 4539, 133, 'SSP'),
(461, '2025-05-08', 22, 22, 134, 'STN'),
(462, '2025-05-08', 12959, 12959, 135, 'SYP'),
(463, '2025-05-08', 18, 18, 136, 'SZL'),
(464, '2025-05-08', 33, 33, 137, 'THB'),
(465, '2025-05-08', 10, 10, 138, 'TJS'),
(466, '2025-05-08', 3, 4, 139, 'TMT'),
(467, '2025-05-08', 3, 3, 140, 'TND'),
(468, '2025-05-08', 2, 2, 141, 'TOP'),
(469, '2025-05-08', 39, 39, 142, 'TRY'),
(470, '2025-05-08', 7, 7, 143, 'TTD'),
(471, '2025-05-08', 1, 2, 144, 'TVD'),
(472, '2025-05-08', 30, 30, 145, 'TWD'),
(473, '2025-05-08', 2692, 2692, 146, 'TZS'),
(474, '2025-05-08', 41, 41, 147, 'UAH'),
(475, '2025-05-08', 3660, 3660, 148, 'UGX'),
(476, '2025-05-08', 1, 1, 149, 'USD'),
(477, '2025-05-08', 42, 42, 150, 'UYU'),
(478, '2025-05-08', 12927, 12927, 151, 'UZS'),
(479, '2025-05-08', 92, 92, 152, 'VES'),
(480, '2025-05-08', 25957, 25957, 153, 'VND'),
(481, '2025-05-08', 121, 121, 154, 'VUV'),
(482, '2025-05-08', 3, 3, 155, 'WST'),
(483, '2025-05-08', 579, 579, 156, 'XAF'),
(484, '2025-05-08', 3, 3, 157, 'XCD'),
(485, '2025-05-08', 2, 2, 158, 'XCG'),
(486, '2025-05-08', 1, 1, 159, 'XDR'),
(487, '2025-05-08', 579, 579, 160, 'XOF'),
(488, '2025-05-08', 105, 105, 161, 'XPF'),
(489, '2025-05-08', 245, 245, 162, 'YER'),
(490, '2025-05-08', 18, 18, 163, 'ZAR'),
(491, '2025-05-08', 27, 27, 164, 'ZMW'),
(492, '2025-05-08', 7, 7, 165, 'ZWL'),
(493, '2025-05-08', 1, 1, 166, 'EUR');

-- --------------------------------------------------------

--
-- Table structure for table `transactiontaux`
--

CREATE TABLE `transactiontaux` (
  `id` int(11) NOT NULL,
  `montant` int(11) NOT NULL,
  `deviseSource` varchar(20) NOT NULL,
  `deviseCible` varchar(20) NOT NULL,
  `montantConverti` int(11) NOT NULL,
  `dateTransaction` date NOT NULL,
  `marge` int(11) DEFAULT NULL,
  `utilisateurId` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `transactiontaux`
--

INSERT INTO `transactiontaux` (`id`, `montant`, `deviseSource`, `deviseCible`, `montantConverti`, `dateTransaction`, `marge`, `utilisateurId`) VALUES
(7, 200, 'EUR', 'MGA', 842840, '2025-05-07', 44360, 3),
(8, 300, 'EUR', 'MGA', 1264260, '2025-05-07', 66540, 3);

-- --------------------------------------------------------

--
-- Table structure for table `utilisateur`
--

CREATE TABLE `utilisateur` (
  `id` int(11) NOT NULL,
  `nom` varchar(50) NOT NULL,
  `email` varchar(50) NOT NULL,
  `motDePasse` varchar(255) DEFAULT NULL,
  `role` enum('Administrateur','Caisseur','Client') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `utilisateur`
--

INSERT INTO `utilisateur` (`id`, `nom`, `email`, `motDePasse`, `role`) VALUES
(3, 'Fanilo', 'hery@gmail.com', '$2b$10$.vKxLNNpSWQ8xFpvZww.YOJMe9c9h495giVMF4zG.sjLOweaMi79q', 'Administrateur'),
(5, 'Hery Fanilo', 'hery12@gmail.com', '$2b$10$Lez/jUngEsLCyFKe6xDT6.Cq9ilrBkJj/fec6CJQuD9keTXFQBm1y', 'Administrateur');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `devise`
--
ALTER TABLE `devise`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `codeISO` (`codeISO`);

--
-- Indexes for table `taux`
--
ALTER TABLE `taux`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_deviseId` (`deviseId`);

--
-- Indexes for table `transactiontaux`
--
ALTER TABLE `transactiontaux`
  ADD PRIMARY KEY (`id`),
  ADD KEY `utilisateurId` (`utilisateurId`);

--
-- Indexes for table `utilisateur`
--
ALTER TABLE `utilisateur`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `devise`
--
ALTER TABLE `devise`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=167;

--
-- AUTO_INCREMENT for table `taux`
--
ALTER TABLE `taux`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=494;

--
-- AUTO_INCREMENT for table `transactiontaux`
--
ALTER TABLE `transactiontaux`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `utilisateur`
--
ALTER TABLE `utilisateur`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `taux`
--
ALTER TABLE `taux`
  ADD CONSTRAINT `fk_deviseId` FOREIGN KEY (`deviseId`) REFERENCES `devise` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `transactiontaux`
--
ALTER TABLE `transactiontaux`
  ADD CONSTRAINT `transactiontaux_ibfk_1` FOREIGN KEY (`utilisateurId`) REFERENCES `utilisateur` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
