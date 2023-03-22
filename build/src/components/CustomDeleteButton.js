import React, {useState} from 'react';
import { Popconfirm, Button } from 'antd';

export default function CustomDeleteButton(props){


  const [open, setOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const type = props.nature;

  const customTitle = "Delete " + type;
  const customDescription = "Are you sure to delete this " + type + " ?";

  const showPopconfirm = () => {
    setOpen(true);
  };

  const handleOk = () => {
    setConfirmLoading(true);

    setTimeout(() => {
      setOpen(false);
      setConfirmLoading(false);
    }, 5000);
  };

  const handleCancel = () => {
    console.log('Clicked cancel button');
    setOpen(false);
  };

    return (
        <Popconfirm
            title={customTitle}
            description={customDescription}
            open={open}
            onConfirm={() => props.parentMethod(handleOk)}
            okType='danger'
            okButtonProps={{ loading: confirmLoading }}
            onCancel={handleCancel}
            placement="bottom"
            >
            <Button danger={true} onClick={showPopconfirm}>
                {customTitle}
            </Button>
        </Popconfirm>
    )
}