export interface languageSelectModal {
    navigation: any;
    visible: boolean;
    onClose: () => void;
    mode?: "light" | "dark";
    buttonType?: "secondaryYellow" | "primaryPurple" | "outline";
    onLanguageChange?: () => void;
    title?: string;
    loginComponent?:boolean
    

}
