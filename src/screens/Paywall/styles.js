import {StyleSheet} from 'react-native';

const style = StyleSheet.create({
  loadingContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    //paddingHorizontal: 10,
  },
  header: {
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    height: 150,
    backgroundColor: '#FF8F00',
  },
  logo: {
    width: 50,
    height: 50,
    backgroundColor: '#FF8F00',
    paddingTop: 50,
    paddingHorizontal: 50,
    paddingBottom: 30,
  },
  logoDescription: {
    fontFamily: 'Roboto-Medium',
    fontSize: 21,
    color: '#fff',
  },
  closeBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  close_icon: {
    padding: 5,
    borderRadius: 100,
    fontSize: 20,
    backgroundColor: '#ccc',
    opacity: 0.5,
  },
  body: {
    backgroundColor: '#222E35',
    height: '100%',
  },
  PropertyContent: {
    paddingBottom: 30,
  },
  PropertyContentItem: {
    paddingTop: 15,
    paddingBottom: 20,
    paddingHorizontal: 10,
    flexDirection: 'row',
  },
  PropertyRight: {
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  PropertyIcon: {
    borderRadius: 100,
    borderColor: '#FF8F00',
    borderWidth: 2,
    fontSize: 19,
    color: '#FF8F00',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    paddingTop: 5,
    paddingHorizontal: 3,
  },
  PropertyIconNoVisual: {
    fontSize: 30,
    color: '#FF8F00',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  PropertyLeft: {
    paddingLeft: 15,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  PropertyTitle: {
    fontFamily: 'Roboto-Regular',
    fontSize: 19,
    fontWeight: '600',
    color: '#fff',
  },
  PropertyDescription: {
    fontFamily: 'Roboto-Light',
    fontSize: 13,
    color: '#fff',
  },
  choosePlanSeperator: {
    borderWidth: 0.591,
    borderColor: '#fff',
    position: 'absolute',
    left: 0,
    right: 0,
    top: 13,
  },
  seperatorContent: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 20,
  },
  seperatorText: {
    textAlign: 'center',
    backgroundColor: '#8696a0',
    color: '#d1d7db',
    width: '25%',
    borderRadius: 5,
    padding: 3,
  },
  planItem: {
    width: '100%',
  },
  planStep: {
    marginHorizontal: 10,
    marginTop: 40,
  },
  planStepheaderTitle: {
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    paddingVertical: 10,
    backgroundColor: '#696d78',
    color: '#fff',
    fontFamily: 'Roboto-Regular',
    fontSize: 19,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  planStepBody: {
    backgroundColor: '#424242',
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
    marginBottom: 10,
  },
  planStepContent: {
    marginTop: 20,
    paddingHorizontal: 10,
  },
  planStepContentItem: {
    flexDirection: 'row',
    marginBottom: 40,
  },
  planStepContentEndItem: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  planStepRight: {
    borderRadius: 100,
    borderColor: '#fff',
    borderWidth: 3,
    fontSize: 19,
    color: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',

    backgroundColor: '#FF8F00',
    height: 30,
    width: 30,
  },
  planStepLeft: {
    paddingLeft: 10,
    paddingRight: 35,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  planStepSeperator: {
    top: 25,
    position: 'absolute',
    borderWidth: 1.3,
    height: 78,
    borderColor: '#fff',
  },

  planStepIcon: {
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    fontSize: 15,
    fontWeight: 'bold',
    color: '#fff',
  },
  planStepTitle: {
    fontFamily: 'Lato-Regular',
    fontSize: 19,
    color: '#d1d7db',
  },
  planStepDescription: {
    fontFamily: 'Roboto-Medium',
    fontSize: 13,
    marginTop: 5,
    color: '#d1d7db',
  },

  BottomContent: {
    paddingTop: 20,
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  BottomDescription: {
    color: '#d1d7db',
    textAlign: 'justify',
    fontFamily: 'Roboto-Regular',
    fontSize: 13,
  },
  BottomTermsContent: {
    paddingTop: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  BottomTermsTitle: {
    color: '#d1d7db',
    textAlign: 'justify',
    fontFamily: 'Roboto-Regular',
    fontSize: 15,
    textDecorationLine: 'underline',
  },
});

export default style;
