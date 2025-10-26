import React from "react";
import millify from "millify";
import { Collapse, Row, Col, Typography, Avatar } from "antd";
import HTMLReactParser from "html-react-parser";

import { useGetExchangesQuery } from "../services/cryptoApi";
import Loader from "./Loader";

const { Text } = Typography;
const { Panel } = Collapse;

const Exchanges = () => {
  const { data, isFetching, error } = useGetExchangesQuery();
  const exchangesList = data?.data?.exchanges;

  // Loading state
  if (isFetching) return <Loader />;

  // Error state
  if (error)
    return (
      <Text type="danger">
        Unable to fetch exchanges. Check your API key, plan, or network.
      </Text>
    );

  // Handle empty or undefined data
  if (!exchangesList || exchangesList.length === 0)
    return <Text type="secondary">No exchanges data available.</Text>;

  return (
    <>
      <Row className="mb-4">
        <Col span={6}>
          <Text strong>Exchanges</Text>
        </Col>
        <Col span={6}>
          <Text strong>24h Trade Volume</Text>
        </Col>
        <Col span={6}>
          <Text strong>Markets</Text>
        </Col>
        <Col span={6}>
          <Text strong>Change</Text>
        </Col>
      </Row>

      <Row>
        {exchangesList.map((exchange) => (
          <Col span={24} key={exchange.uuid} className="mb-2">
            <Collapse>
              <Panel
                key={exchange.uuid}
                showArrow={false}
                header={
                  <Row align="middle" gutter={16}>
                    <Col span={6} className="flex items-center gap-3">
                      <Text>
                        <strong>{exchange.rank}.</strong>
                      </Text>
                      <Avatar
                        className="exchange-image"
                        src={exchange.iconUrl}
                        alt={exchange.name}
                      />
                      <Text>
                        <strong>{exchange.name}</strong>
                      </Text>
                    </Col>
                    <Col span={6}>
                      <Text>${millify(exchange.volume || 0)}</Text>
                    </Col>
                    <Col span={6}>
                      <Text>{millify(exchange.numberOfMarkets || 0)}</Text>
                    </Col>
                    <Col span={6}>
                      <Text>
                        {Number(exchange.marketShare || 0).toFixed(2)}%
                      </Text>
                    </Col>
                  </Row>
                }
              >
                <div className="text-zinc-400">
                  {exchange.description ? (
                    HTMLReactParser(exchange.description)
                  ) : (
                    <Text type="secondary">No description available.</Text>
                  )}
                </div>
              </Panel>
            </Collapse>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default Exchanges;
