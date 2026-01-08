import {ImageSourcePropType} from 'react-native';

export interface buttonType {
  type?: 'secondaryYellow' | 'primaryPurple' | 'outline';
  onPress?: () => void;
  text: string;
  size?: 'large' | 'small' | 'medium' | 'tiny' | 'mini';
  shape?: 'rounded' | 'rectangle';
  icon?: ImageSourcePropType;
  loadingStatus?: boolean;
  disabled?: boolean;
  btnStyle?: any;
  textStyle?: any;
}

export interface buttonStyleType {
  type: 'secondaryYellow' | 'primaryPurple' | 'outline';
  language: string;
  icon?: ImageSourcePropType;
  size?: 'large' | 'small' | 'medium' | 'tiny' | 'mini';
  shape?: 'rounded' | 'rectangle';
}
