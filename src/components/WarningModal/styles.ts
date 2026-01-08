import { StyleSheet } from "react-native";
import { ColorConstants } from "../../constants/ColorConstants";
import { moderateScale, moderateVerticalScale, scale } from "react-native-size-matters";
import { AppFonts } from "../../constants/AppFonts";

const {jameelNooriNastaleeq,poppinsMedium} = AppFonts;
const getStyles = (language: string) => StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignContent: 'center',
        alignItems: 'center',
      },
      imageView: {
        flex: 1,
        alignItems: 'center',
        marginTop: moderateVerticalScale(30),
      },
      warningImage: {
        width: moderateScale(30),
        height: moderateScale(30),
      },
      textView: {
        alignItems: 'center',
        flex: 1,
        marginHorizontal: moderateScale(27),
        marginTop: moderateVerticalScale(23),
      },
      text: {
        fontSize: scale(17),
        lineHeight: language == 'urdu' ? 28 : undefined,
        fontFamily: language == 'urdu' ? jameelNooriNastaleeq : poppinsMedium,
        textAlign: 'center',
      },
      buttonView: {
        marginTop:moderateVerticalScale(44),
        marginBottom:moderateVerticalScale(40)
      }
})

export default getStyles