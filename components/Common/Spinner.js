import  styled from '@emotion/styled';
import Loader from "react-spinners/ClipLoader";

function Spinner(props) {
  return (
    <Container className={props.className}>
      <Loader color={props.color ? props.color : '#00ADEF'} loading={true} size={props.size || 18} margin={2} cssOverride={{borderWidth: '16px !important'}} />
    </Container>
  );
}

const Container = styled.div`
  width: max-content;
  margin: 0 auto;
  display:block;
  & > span {
    border-width: 3px !important;
  }
`

export default Spinner;