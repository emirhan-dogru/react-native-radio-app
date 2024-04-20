import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  Pressable,
} from 'react-native';
import Modal from 'react-native-modal';
import { useTranslation } from 'react-i18next';
import { Color, FontFamily, FontSize } from '../../GlobalStyles';
import Stars from 'react-native-stars';
import Icon from 'react-native-vector-icons/Octicons';
import { playStoreUrl } from '../../env';

const RatingModal = ({ open, close }) => {
  const { t } = useTranslation();
  const [buttonDisabled, setButtonDisabled] = useState(true)

    const styles = useMemo(() => StyleSheet.create({
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      backgroundColor: '#fff',
      width: Dimensions.get('window').width - 40,
      height: 450,
      paddingTop: 30,
      borderRadius: 10,
    },
    modalTop: {
      alignItems: 'center',
      paddingHorizontal: 25,
    },

    descriptionContent: {
      height: 170
    },

    star: {
      fontSize: 37,
      color: '#0004'
    },
    star_activated: {
      fontSize: 37,
      color: Color.primaryColor
    },
    topIcon: {
      width: 60,
      height: 60
    },
    modalTwoWayTitle: {
      marginTop: 30,
      marginBottom: 5,
      fontSize: FontSize.size_5xl,
      fontWeight: 'bold',
      fontFamily: FontFamily.circularStd,
      color: '#000',
      textAlign: 'center',
    },
    modalTwoWayDescription: {
      fontSize: FontSize.size_lg,
      fontFamily: FontFamily.textSRegular,
      color: '#000',
      textAlign: 'center',
      width: 300,
    },
    modaldescription: {
      marginTop: 20,
      fontSize: 22,
      fontFamily: FontFamily.textSRegular,
      color: '#000',
      textAlign: 'center',
    },
    modalBottom: {
      alignItems: 'flex-start',
      paddingHorizontal: 25,
      marginTop: 20,
    },
    modalSubtitle: {
      fontSize: 20,
      fontWeight: '600',
      fontFamily: FontFamily.textSRegular,
    },
    modalBtnContent: {
      paddingHorizontal: 15,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 10,
      width: '100%',
      height: 70,
      marginTop: 20
    },
    modalBtnText: {
      color: '#fff',
      fontSize: FontSize.size_5xl,
      fontFamily: FontFamily.circularStd,
      textAlign: 'center',
    },
    rightward: {
      position: 'absolute',
      right: 32,
      top: -15,
      width: 40,
      height: 40
    },
    fivestar_upper: {
      position: 'absolute',
      right: '3%',
      bottom: '7%',
      width: 50,
      height: 50
    }
  }), []);


  const [rating, setRating] = useState(0)
  const [description, setDescription] = useState({
    title: "",
    subtitle: t('ratingModal.emptyRatingMessage')
  })

  useEffect(() => {
    if (rating === 0) {
      setButtonDisabled(true)

    }
    else {
      setButtonDisabled(false)
    }

    if (rating === 0) {
      setDescription({
        title: "",
        subtitle: t('ratingModal.emptyRatingMessage')
      })
    }
    else if (rating === 1 || rating === 2 || rating === 3) {
      setDescription({
        title: t('ratingModal.badRating.title'),
        subtitle: t('ratingModal.badRating.message')
      })
    }
    else if (rating === 4 || rating === 5) {
      setDescription({
        title: t('ratingModal.goodRating.title'),
        subtitle: t('ratingModal.goodRating.title')
      })
    }

  }, [rating])




  const handleRatingChanged = (newRating) => {
    // Yıldıza basıldığında ratingi güncelle
    setRating(newRating === rating ? 0 : newRating);
  };

  const sendRating = () => {
    if (rating === 5) {
      playStoreUrl();
    }

    close()
    setTimeout(() => {
      setRating(0)
    }, 500)
  }

  return (
    <Modal
      isVisible={open}
      onTouchOutside={close}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropOpacity={0.5}
      backdropColor="black"
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.modalTop}>
            {(rating === 0) && <Image source={require('../../assets/severe.png')} style={styles.topIcon} />}
            {(rating === 1 || rating === 2) && <Image source={require('../../assets/sad.png')} style={styles.topIcon} />}
            {(rating === 3) && <Image source={require('../../assets/dispirited.png')} style={styles.topIcon} />}
            {(rating === 4) && <Image source={require('../../assets/happy.png')} style={styles.topIcon} />}
            {(rating === 5) && <Image source={require('../../assets/partying.png')} style={styles.topIcon} />}

            {rating === 0 ?
              <View style={styles.descriptionContent}>
                <Text style={styles.modaldescription}>{description.subtitle}</Text>
              </View>
              :
              <View style={styles.descriptionContent}>
                <Text style={styles.modalTwoWayTitle}>{description.title}</Text>
                <Text style={styles.modalTwoWayDescription}>{description.subtitle}</Text>
              </View>
            }

            <Stars
              default={rating}
              count={5}
              spacing={35}
              update={(rating) => handleRatingChanged(rating)}
              fullStar={<Icon name={'star-fill'} style={styles.star_activated} />}
              emptyStar={<Icon name={'star'} style={styles.star} />}
            />
            {/* <Image style={styles.fivestar_upper} source={require('../../assets/five_star.png')} /> */}

          </View>
          <View style={styles.modalBottom}>
            <Text style={styles.modalSubtitle}>{t('ratingModal.bottomSubtitle')}</Text>
            <Image style={styles.rightward} source={require('../../assets/rightward.png')} />
            <Pressable android_ripple={{ color: '#ccc' }} style={[styles.modalBtnContent, { backgroundColor: buttonDisabled ? Color.disabledColor : Color.primaryColor }]} disabled={buttonDisabled} onPress={sendRating}>
            {rating !== 5 ? <Text style={styles.modalBtnText}>{ t('ratingModal.ratingButton') }</Text>
                  : <Text style={styles.modalBtnText}>{ t('ratingModal.ratingPlayStoreButton') }</Text>
                }
            </Pressable>

          </View>
        </View>

      </View>
    </Modal>
  );
};

export default RatingModal;
