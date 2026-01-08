import * as Yup from 'yup';

export default Yup.object().shape({
  name: Yup.string().label('Name').required('validate_user_name'),
});
