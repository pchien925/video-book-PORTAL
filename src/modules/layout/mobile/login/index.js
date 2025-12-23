import React, { useState } from 'react';
import OtpInput from 'react-otp-input';
import Button from '@components/common/elements/Button';
import Flex from '@components/common/elements/Flex';
import { Form } from '@components/common/elements/Form';
import { InputField } from '@components/common/elements/Input';
import { PasswordField } from '@components/common/elements/PasswordInput';
import { Buffer } from 'buffer';

import styles from './index.module.scss';

window.Buffer = window.Buffer || Buffer;

const LoginMobileComponent = ({
    onFinish,
    onFinishOTP,
    handleForgotPasswordClick,
    loading,
    loadingVerifyCredential,
    form,
    imgUrl,
    isOtp,
    loadingApp,
}) => {
    const [ otp, setOtpLocal ] = useState('');

    const handleSubmit = () => {
        onFinishOTP(otp);
    };

    return (
        <div className={styles.loginPage}>
            {!isOtp ? (
                <div className={styles.loginForm}>
                    <h2 className={styles.customTitle}>Đăng nhập</h2>
                    <Form form={form} onFinish={onFinish}>
                        <Flex direction="column" rowGap="24px">
                            <InputField
                                name="username"
                                label="Tài khoản"
                                required
                                placeholder="Nhập tài khoản"
                                className={styles.input}
                            />
                            <PasswordField
                                name="password"
                                label="Mật khẩu"
                                required
                                placeholder="Nhập mật khẩu"
                                className={styles.passwordInput}
                                iconStyle={{ marginRight: '20px' }}
                            />
                            <Button
                                loaderProps={loading}
                                loading={loading || loadingVerifyCredential || loadingApp}
                                className={styles.btn}
                                buttonType="submit"
                            >
                            Đăng nhập
                            </Button>
                        </Flex>
                        {/* <div className={styles.forgotPassword} onClick={handleForgotPasswordClick}>
                            Quên mật khẩu?
                        </div> */}
                        
                    </Form>
                </div>
            ) : (
                <div className={styles.confirmOTP}>
                    <h3 className={styles.titleOTP}>Xác thực OTP</h3>
                    {imgUrl != null ? (
                        <div className={styles.qrUrl}>
                            <span className={styles.note}>
                                Thiết lập tài khoản mới trong ứng dụng xác thực của bạn và quét mã vạch QR sau
                            </span>
                            <img src={imgUrl} style={{ width: 240, height: 240 }} />
                        </div>
                    ) : (
                        <div>
                            <span className={styles.note}>Nhập mã OTP</span>
                        </div>
                    )}
                    <Form onFinish={handleSubmit}>
                        <div className={styles.otpContainer}>
                            <OtpInput
                                value={otp}
                                onChange={setOtpLocal}
                                numInputs={6}
                                inputType="number"
                                inputStyle={styles.otpInput}
                                renderInput={(props) => <input {...props} />}
                            />
                        </div>
                        <Flex gap={15}>
                            <Button
                                loaderProps={loadingVerifyCredential}
                                loading={loading || loadingVerifyCredential || loadingApp}
                                className={styles.btn}
                                buttonType="submit"
                            >
                                Tiếp tục
                            </Button>
                        </Flex>
                    </Form>
                </div>
            )}
        </div>
    );
};

export default LoginMobileComponent;
