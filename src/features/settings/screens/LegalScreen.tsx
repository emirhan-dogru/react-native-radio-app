import React from 'react';
import {View, Text, ScrollView, Pressable, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {Screen} from '@shared/components/layout/Screen';
import {useTheme} from '@shared/theme/useTheme';
import type {RouteProp} from '@react-navigation/native';
import type {RootStackParamList} from '@apptypes/navigation';

type LegalRouteProp = RouteProp<RootStackParamList, 'Legal'>;

interface Section {
  title: string;
  body: string;
}

const PRIVACY_EN: Section[] = [
  {
    title: 'Privacy Policy',
    body: 'This privacy policy has been created to inform you about how EDR Software Corp., the operator of Rexis ("We", "Us", or "Our"), collects, uses, and protects your personal information when you visit our website or use our mobile application.',
  },
  {
    title: 'Collected Information',
    body: 'When you visit our website or use our mobile application, you may provide us with personal information such as your name, email address, phone number, and similar details.',
  },
  {
    title: 'Cookies',
    body: 'Cookies are small text files placed in your browser. They are used to boost site performance, improve user experience, and store your preferences.',
  },
  {
    title: 'Usage Information',
    body: 'Our site automatically collects usage data including your IP address, device information, browser type, visit dates, and more. This data helps us analyze and improve our services.',
  },
  {
    title: 'Use of Personal Data',
    body: 'Your personal data may be used for the following purposes:\n\n• Providing and processing services\n• Sending information, news, and offers\n• Supporting customer service\n• Conducting analyses and improving services',
  },
  {
    title: 'Sharing Personal Data',
    body: 'We will not share, sell, or rent your personal data to third parties. However, data may be shared with authorized bodies as required by applicable laws and regulations.',
  },
  {
    title: "Children's Privacy",
    body: 'Our site does not knowingly collect personal information from children under 13. Children under 13 are asked not to submit personal data without the guidance of an adult.',
  },
  {
    title: 'Changes',
    body: 'This privacy policy may be updated periodically. Changes will be posted on our website or mobile application.',
  },
  {
    title: 'Contact',
    body: 'If you have any questions about this privacy policy or your personal data, please contact us at:\n\nemirhan-dogru@hotmail.com\n\nThank you for choosing Rexis. We are committed to protecting your privacy.',
  },
];

const PRIVACY_TR: Section[] = [
  {
    title: 'Gizlilik Politikası',
    body: 'Bu gizlilik politikası, EDR Software Corp. tarafından işletilen Rexis ("Biz", "Bize" veya "Bizim") web sitemizi ziyaret ettiğinizde veya mobil uygulamamızı kullandığınızda kişisel bilgilerinizin nasıl toplandığını, kullanıldığını ve korunduğunu açıklamak amacıyla oluşturulmuştur.',
  },
  {
    title: 'Topladığımız Bilgiler',
    body: 'Web sitemizi ziyaret ettiğinizde veya mobil uygulamamızı kullandığınızda, adınız, e-posta adresiniz, telefon numaranız ve benzeri kişisel bilgilerinizi bize sağlayabilirsiniz.',
  },
  {
    title: 'Çerezler',
    body: 'Çerezler, tarayıcınıza yerleştirilen küçük metin dosyalarıdır. Site performansını artırmak, kullanıcı deneyimini geliştirmek ve tercihlerinizi hatırlamak için kullanılır.',
  },
  {
    title: 'Kullanım Bilgileri',
    body: 'Sitemiz, IP adresiniz, cihaz bilgileri, tarayıcı türü, ziyaret tarihleri ve daha fazlasını içeren kullanım verilerini otomatik olarak toplar. Bu veriler, hizmetlerimizi analiz etmek ve iyileştirmek için kullanılır.',
  },
  {
    title: 'Kişisel Bilgilerin Kullanımı',
    body: 'Kişisel verileriniz aşağıdaki amaçlarla kullanılabilir:\n\n• Hizmetlerin sağlanması ve işlenmesi\n• Bilgi, haber ve tekliflerin gönderilmesi\n• Müşteri hizmetlerinin desteklenmesi\n• Analiz yapılması ve hizmetlerin iyileştirilmesi',
  },
  {
    title: 'Kişisel Bilgilerin Paylaşımı',
    body: 'Kişisel verilerinizi üçüncü taraflarla paylaşmayız, satmayız veya kiralamayız. Ancak yasal gereklilikler, uygulanabilir yasalar ve düzenlemeler gereği yetkili kurumlarla paylaşılabilir.',
  },
  {
    title: 'Çocukların Gizliliği',
    body: 'Sitemiz, 13 yaşın altındaki çocuklardan bilerek kişisel bilgi toplamaz. 13 yaşın altındaki çocukların bir yetişkin rehberliği olmadan kişisel bilgi paylaşmamaları rica olunur.',
  },
  {
    title: 'Değişiklikler',
    body: 'Bu gizlilik politikası periyodik olarak güncellenebilir. Değişiklikler web sitemizde veya mobil uygulamamızda yayınlanacaktır.',
  },
  {
    title: 'İletişim',
    body: 'Gizlilik politikamız veya kişisel verileriniz hakkında sorularınız varsa, lütfen bizimle iletişime geçin:\n\nemirhan-dogru@hotmail.com\n\nRexis\'i tercih ettiğiniz için teşekkür ederiz. Gizliliğinizi korumaya kararlıyız.',
  },
];

const TERMS_EN: Section[] = [
  {
    title: 'Terms of Use for Rexis Mobile Application',
    body: 'Last Updated: 07/02/2025\n\nPlease read and accept these terms before using the application. These terms govern use of the Rexis mobile application.',
  },
  {
    title: '1. Acceptance of Terms',
    body: 'By using the Rexis application, you are considered to have accepted the following terms of use. If you do not agree with these terms, please do not use the application.',
  },
  {
    title: '2. Service Description',
    body: 'Rexis is a mobile application for listening to online radio broadcasts. It allows users to search for radio stations, create playlists, and listen to radio content.',
  },
  {
    title: '3. User Responsibilities',
    body: '• Users must only use the application for lawful purposes.\n• Users must not use the application to violate the rights or safety of others.\n• Users are responsible for taking privacy and security measures while using the application.',
  },
  {
    title: '4. Data Collection and Privacy',
    body: 'Rexis collects and processes user data. For details, please refer to our Privacy Policy.',
  },
  {
    title: '5. Copyright and Ownership Rights',
    body: 'All copyright and ownership rights to the Rexis application belong to Rexis. Copying or redistributing application content is prohibited.',
  },
  {
    title: '6. Service Changes and Termination',
    body: 'Rexis reserves the right to modify or discontinue its services at any time.',
  },
  {
    title: '7. Contact',
    body: 'If you have questions or need to reach us, please contact:\n\nemirhan-dogru@hotmail.com',
  },
  {
    title: '8. Changes and Updates',
    body: 'Rexis may update these terms at any time. Users are responsible for checking for updates regularly.',
  },
  {
    title: '9. Final Word',
    body: 'These terms govern usage of the Rexis mobile application. By accepting them, you are permitted to use the application.\n\nThank you for choosing Rexis. We wish you enjoyable listening!',
  },
];

const TERMS_TR: Section[] = [
  {
    title: 'Rexis Mobil Uygulama Kullanım Şartları',
    body: 'Son Güncelleme: 07/02/2025\n\nUygulamayı kullanmadan önce lütfen bu şartları okuyun ve kabul edin. Bu şartlar, Rexis mobil uygulamasının kullanımını düzenlemektedir.',
  },
  {
    title: '1. Kabullenme Şartları',
    body: 'Rexis uygulamasını kullanarak, aşağıdaki kullanım şartlarını kabul etmiş sayılırsınız. Bu şartları kabul etmiyorsanız, lütfen uygulamayı kullanmayınız.',
  },
  {
    title: '2. Hizmet Tanımı',
    body: 'Rexis, çevrimiçi radyo yayınlarını dinlemek için geliştirilmiş bir mobil uygulamadır. Kullanıcılar radyo istasyonlarını arayabilir, çalma listeleri oluşturabilir ve radyo içeriği dinleyebilir.',
  },
  {
    title: '3. Kullanıcı Sorumlulukları',
    body: '• Kullanıcılar uygulamayı yalnızca yasal amaçlarla kullanmalıdır.\n• Kullanıcılar, başkalarının haklarını veya güvenliğini ihlal edecek şekilde uygulamayı kullanmamalıdır.\n• Kullanıcılar, uygulamayı kullanırken gizlilik ve güvenlik önlemleri almaktan sorumludur.',
  },
  {
    title: '4. Veri Toplama ve Gizlilik',
    body: 'Rexis, kullanıcı verilerini toplar ve işler. Detaylar için lütfen Gizlilik Politikamızı inceleyiniz.',
  },
  {
    title: '5. Telif Hakkı ve Mülkiyet Hakları',
    body: 'Rexis uygulamasının tüm telif hakları ve mülkiyet hakları Rexis\'a aittir. Uygulama içeriğinin kopyalanması veya yeniden dağıtılması yasaktır.',
  },
  {
    title: '6. Hizmet Değişiklikleri ve Sonlandırma',
    body: 'Rexis, hizmetlerini herhangi bir zamanda değiştirme veya sonlandırma hakkını saklı tutar.',
  },
  {
    title: '7. İletişim',
    body: 'Sorularınız veya iletişim ihtiyaçlarınız için lütfen bize ulaşın:\n\nemirhan-dogru@hotmail.com',
  },
  {
    title: '8. Değişiklikler ve Güncellemeler',
    body: 'Rexis, bu şartları herhangi bir zamanda güncelleme hakkını saklı tutar. Kullanıcılar, güncellemeleri düzenli olarak kontrol etmekle yükümlüdür.',
  },
  {
    title: '9. Son Söz',
    body: 'Bu şartlar, Rexis mobil uygulamasının kullanımını düzenlemektedir. Kabul ederek uygulamayı kullanabilirsiniz.\n\nRexis\'i tercih ettiğiniz için teşekkür ederiz. Keyifli dinlemeler dileriz!',
  },
];

function getContent(type: 'privacy' | 'terms', lang: string): Section[] {
  const isTr = lang === 'tr';
  if (type === 'privacy') {
    return isTr ? PRIVACY_TR : PRIVACY_EN;
  }
  return isTr ? TERMS_TR : TERMS_EN;
}

function getTitle(type: 'privacy' | 'terms', lang: string): string {
  const isTr = lang === 'tr';
  if (type === 'privacy') {
    return isTr ? 'Gizlilik Politikası' : 'Privacy Policy';
  }
  return isTr ? 'Kullanım Şartları' : 'Terms of Use';
}

export function LegalScreen() {
  const {theme} = useTheme();
  const {i18n} = useTranslation();
  const navigation = useNavigation();
  const route = useRoute<LegalRouteProp>();
  const {type} = route.params;

  const sections = getContent(type, i18n.language);
  const title = getTitle(type, i18n.language);

  return (
    <Screen>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={16}>
          <Icon name="arrow-back" size={24} color={theme.colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, {color: theme.colors.text}]}>
          {title}
        </Text>
        <View style={{width: 24}} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {sections.map((section, index) => (
          <View key={index} style={styles.section}>
            {index > 0 && (
              <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
                {section.title}
              </Text>
            )}
            <Text style={[styles.sectionBody, {color: theme.colors.textSecondary}]}>
              {section.body}
            </Text>
          </View>
        ))}
        <View style={{height: 40}} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  sectionBody: {
    fontSize: 14,
    lineHeight: 22,
  },
});
