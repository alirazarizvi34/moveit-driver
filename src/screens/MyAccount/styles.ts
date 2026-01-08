import { StyleSheet } from "react-native";
import { ColorConstants } from "../../constants/ColorConstants";
import { moderateScale } from "react-native-size-matters";


const getStyles = () => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorConstants.white
    },
    innerContainer:{
        paddingHorizontal:moderateScale(22),
        paddingVertical:moderateScale(20)
    }
})
export default getStyles